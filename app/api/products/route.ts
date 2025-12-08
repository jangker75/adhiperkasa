import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  errorResponse,
  unauthorizedResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

// GET /api/products - List all products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const perPage = parseInt(searchParams.get("per_page") || "10");
    const categoryId = searchParams.get("category_id");
    const published = searchParams.get("published");
    const featured = searchParams.get("featured");

    const where: Record<string, unknown> = {};
    if (categoryId) where.categoryId = categoryId;
    if (published === "true") where.isPublished = true;
    if (featured === "true") where.isFeatured = true;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip: (page - 1) * perPage,
        take: perPage,
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        include: {
          category: true,
          images: {
            orderBy: { order: "asc" },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    const formattedProducts = products.map((product: typeof products[number]) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      short_description: product.shortDescription,
      category_id: product.categoryId,
      category: product.category
        ? {
            id: product.category.id,
            name: product.category.name,
            slug: product.category.slug,
          }
        : null,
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
    }));

    return successResponse({
      data: formattedProducts,
      meta: {
        total,
        page,
        per_page: perPage,
        total_pages: Math.ceil(total / perPage),
      },
    });
  } catch (error) {
    console.error("Get products error:", error);
    return serverErrorResponse();
  }
}

// POST /api/products - Create a new product
export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const body = await request.json();
    const {
      name,
      slug,
      description,
      short_description,
      category_id,
      features,
      specifications,
      is_featured,
    } = body;

    if (!name || !slug || !category_id) {
      return errorResponse("Name, slug, and category_id are required");
    }

    // Check if slug already exists
    const existingProduct = await prisma.product.findUnique({
      where: { slug },
    });

    if (existingProduct) {
      return errorResponse("A product with this slug already exists");
    }

    // Check if category exists
    const category = await prisma.category.findUnique({
      where: { id: category_id },
    });

    if (!category) {
      return errorResponse("Category not found");
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug: slug.toLowerCase(),
        description,
        shortDescription: short_description,
        categoryId: category_id,
        features: features || [],
        specifications: specifications || {},
        isFeatured: is_featured || false,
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
      category: {
        id: product.category.id,
        name: product.category.name,
        slug: product.category.slug,
      },
      features: product.features,
      specifications: product.specifications,
      is_featured: product.isFeatured,
      is_published: product.isPublished,
      created_at: product.createdAt.toISOString(),
      updated_at: product.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Create product error:", error);
    return serverErrorResponse();
  }
}
