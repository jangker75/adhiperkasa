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

// GET /api/products/[id] - Get a single product
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const product = await prisma.product.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        category: true,
        images: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!product) {
      return notFoundResponse("Product not found");
    }

    return successResponse({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      short_description: product.shortDescription,
      category_id: product.categoryId,
      category: {
        id: product.category.id,
        name: product.category.name,
        slug: product.category.slug,
      },
      images: product.images.map((img: typeof product.images[number]) => ({
        id: img.id,
        url: img.url,
        alt: img.alt,
        is_primary: img.isPrimary,
        order: img.order,
      })),
      features: product.features,
      specifications: product.specifications,
      is_featured: product.isFeatured,
      is_published: product.isPublished,
      order: product.order,
      created_at: product.createdAt.toISOString(),
      updated_at: product.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Get product error:", error);
    return serverErrorResponse();
  }
}

// PUT /api/products/[id] - Update a product
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const body = await request.json();

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return notFoundResponse("Product not found");
    }

    // Check if new slug conflicts
    if (body.slug && body.slug !== existingProduct.slug) {
      const slugExists = await prisma.product.findUnique({
        where: { slug: body.slug },
      });
      if (slugExists) {
        return errorResponse("A product with this slug already exists");
      }
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(body.name && { name: body.name }),
        ...(body.slug && { slug: body.slug.toLowerCase() }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.short_description !== undefined && {
          shortDescription: body.short_description,
        }),
        ...(body.category_id && { categoryId: body.category_id }),
        ...(body.features && { features: body.features }),
        ...(body.specifications && { specifications: body.specifications }),
        ...(body.is_featured !== undefined && { isFeatured: body.is_featured }),
        ...(body.is_published !== undefined && { isPublished: body.is_published }),
        ...(body.order !== undefined && { order: body.order }),
      },
      include: {
        category: true,
        images: true,
      },
    });

    return successResponse({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      short_description: product.shortDescription,
      category_id: product.categoryId,
      is_featured: product.isFeatured,
      is_published: product.isPublished,
      created_at: product.createdAt.toISOString(),
      updated_at: product.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Update product error:", error);
    return serverErrorResponse();
  }
}

// DELETE /api/products/[id] - Delete a product
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return notFoundResponse("Product not found");
    }

    await prisma.product.delete({
      where: { id },
    });

    return successResponse({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete product error:", error);
    return serverErrorResponse();
  }
}
