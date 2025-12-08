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

// GET /api/pages/[id] - Get a single page
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Try to find by ID first, then by slug
    const page = await prisma.page.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        sections: {
          orderBy: { order: "asc" },
        },
        seo: true,
      },
    });

    if (!page) {
      return notFoundResponse("Page not found");
    }

    return successResponse({
      id: page.id,
      title: page.title,
      slug: page.slug,
      description: page.description,
      is_published: page.isPublished,
      sections: page.sections.map((s: typeof page.sections[number]) => ({
        id: s.id,
        type: s.type.toLowerCase(),
        title: s.title,
        subtitle: s.subtitle,
        content: s.content,
        data: s.data,
        order: s.order,
        is_visible: s.isVisible,
      })),
      seo: page.seo
        ? {
            title: page.seo.title,
            description: page.seo.description,
            keywords: page.seo.keywords,
            og_title: page.seo.ogTitle,
            og_description: page.seo.ogDescription,
            og_image: page.seo.ogImage,
          }
        : null,
      created_at: page.createdAt.toISOString(),
      updated_at: page.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Get page error:", error);
    return serverErrorResponse();
  }
}

// PUT /api/pages/[id] - Update a page
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const body = await request.json();
    const { title, slug, description, is_published } = body;

    const existingPage = await prisma.page.findUnique({
      where: { id },
    });

    if (!existingPage) {
      return notFoundResponse("Page not found");
    }

    // Check if new slug conflicts with another page
    if (slug && slug !== existingPage.slug) {
      const slugExists = await prisma.page.findUnique({
        where: { slug },
      });
      if (slugExists) {
        return errorResponse("A page with this slug already exists");
      }
    }

    const page = await prisma.page.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(slug && { slug: slug.toLowerCase() }),
        ...(description !== undefined && { description }),
        ...(is_published !== undefined && { isPublished: is_published }),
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
    console.error("Update page error:", error);
    return serverErrorResponse();
  }
}

// DELETE /api/pages/[id] - Delete a page
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const existingPage = await prisma.page.findUnique({
      where: { id },
    });

    if (!existingPage) {
      return notFoundResponse("Page not found");
    }

    await prisma.page.delete({
      where: { id },
    });

    return successResponse({ message: "Page deleted successfully" });
  } catch (error) {
    console.error("Delete page error:", error);
    return serverErrorResponse();
  }
}
