import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  errorResponse,
  unauthorizedResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

// GET /api/pages - List all pages
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get("published");

    const where = published === "true" ? { isPublished: true } : {};

    const pages = await prisma.page.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        seo: true,
        _count: {
          select: { sections: true },
        },
      },
    });

    const formattedPages = pages.map((page: typeof pages[number]) => ({
      id: page.id,
      title: page.title,
      slug: page.slug,
      description: page.description,
      is_published: page.isPublished,
      sections_count: page._count.sections,
      created_at: page.createdAt.toISOString(),
      updated_at: page.updatedAt.toISOString(),
    }));

    return successResponse(formattedPages);
  } catch (error) {
    console.error("Get pages error:", error);
    return serverErrorResponse();
  }
}

// POST /api/pages - Create a new page
export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const body = await request.json();
    const { title, slug, description } = body;

    if (!title || !slug) {
      return errorResponse("Title and slug are required");
    }

    // Check if slug already exists
    const existingPage = await prisma.page.findUnique({
      where: { slug },
    });

    if (existingPage) {
      return errorResponse("A page with this slug already exists");
    }

    const page = await prisma.page.create({
      data: {
        title,
        slug: slug.toLowerCase(),
        description,
      },
    });

    return successResponse({
      id: page.id,
      title: page.title,
      slug: page.slug,
      description: page.description,
      is_published: page.isPublished,
      created_at: page.createdAt.toISOString(),
      updated_at: page.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Create page error:", error);
    return serverErrorResponse();
  }
}
