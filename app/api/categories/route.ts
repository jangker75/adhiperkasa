import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  errorResponse,
  unauthorizedResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

// GET /api/categories - List all categories
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: [{ order: "asc" }, { name: "asc" }],
      include: {
        _count: {
          select: { products: true },
        },
      },
    });

    const formattedCategories = categories.map((cat: typeof categories[number]) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      image: cat.image,
      parent_id: cat.parentId,
      order: cat.order,
      products_count: cat._count.products,
      created_at: cat.createdAt.toISOString(),
      updated_at: cat.updatedAt.toISOString(),
    }));

    return successResponse(formattedCategories);
  } catch (error) {
    console.error("Get categories error:", error);
    return serverErrorResponse();
  }
}

// POST /api/categories - Create a new category
export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const body = await request.json();
    const { name, slug, description, image, parent_id, order } = body;

    if (!name || !slug) {
      return errorResponse("Name and slug are required");
    }

    // Check if slug already exists
    const existingCategory = await prisma.category.findUnique({
      where: { slug },
    });

    if (existingCategory) {
      return errorResponse("A category with this slug already exists");
    }

    const category = await prisma.category.create({
      data: {
        name,
        slug: slug.toLowerCase(),
        description,
        image,
        parentId: parent_id,
        order: order || 0,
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
    console.error("Create category error:", error);
    return serverErrorResponse();
  }
}
