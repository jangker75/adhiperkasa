import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  errorResponse,
  unauthorizedResponse,
  notFoundResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/categories/[id] - Get a single category
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const category = await prisma.category.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        products: {
          where: { isPublished: true },
          take: 10,
          orderBy: { order: "asc" },
        },
        _count: {
          select: { products: true },
        },
      },
    });

    if (!category) {
      return notFoundResponse("Category not found");
    }

    return successResponse({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: category.image,
      parent_id: category.parentId,
      order: category.order,
      products_count: category._count.products,
      created_at: category.createdAt.toISOString(),
      updated_at: category.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Get category error:", error);
    return serverErrorResponse();
  }
}

// PUT /api/categories/[id] - Update a category
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const body = await request.json();

    const existingCategory = await prisma.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return notFoundResponse("Category not found");
    }

    // Check if new slug conflicts
    if (body.slug && body.slug !== existingCategory.slug) {
      const slugExists = await prisma.category.findUnique({
        where: { slug: body.slug },
      });
      if (slugExists) {
        return errorResponse("A category with this slug already exists");
      }
    }

    const category = await prisma.category.update({
      where: { id },
      data: {
        ...(body.name && { name: body.name }),
        ...(body.slug && { slug: body.slug.toLowerCase() }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.image !== undefined && { image: body.image }),
        ...(body.parent_id !== undefined && { parentId: body.parent_id }),
        ...(body.order !== undefined && { order: body.order }),
      },
    });

    return successResponse({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: category.image,
      parent_id: category.parentId,
      order: category.order,
      created_at: category.createdAt.toISOString(),
      updated_at: category.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Update category error:", error);
    return serverErrorResponse();
  }
}

// DELETE /api/categories/[id] - Delete a category
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const existingCategory = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });

    if (!existingCategory) {
      return notFoundResponse("Category not found");
    }

    if (existingCategory._count.products > 0) {
      return errorResponse(
        "Cannot delete category with products. Please move or delete products first."
      );
    }

    await prisma.category.delete({
      where: { id },
    });

    return successResponse({ message: "Category deleted successfully" });
  } catch (error) {
    console.error("Delete category error:", error);
    return serverErrorResponse();
  }
}
