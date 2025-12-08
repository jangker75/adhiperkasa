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

const MAX_IMAGES = 8;

// GET /api/products/[id]/images - Get product images
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!product) {
      return notFoundResponse("Product not found");
    }

    return successResponse(
      product.images.map((img: typeof product.images[number]) => ({
        id: img.id,
        url: img.url,
        alt: img.alt,
        is_primary: img.isPrimary,
        order: img.order,
      }))
    );
  } catch (error) {
    console.error("Get product images error:", error);
    return serverErrorResponse();
  }
}

// POST /api/products/[id]/images - Add images to product
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const body = await request.json();

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        images: true,
      },
    });

    if (!product) {
      return notFoundResponse("Product not found");
    }

    // Check max images limit
    const currentImageCount = product.images.length;
    const newImages = Array.isArray(body.images) ? body.images : [body];
    
    if (currentImageCount + newImages.length > MAX_IMAGES) {
      return errorResponse(
        `Cannot add ${newImages.length} images. Product already has ${currentImageCount} images. Maximum allowed is ${MAX_IMAGES}.`
      );
    }

    // Get the highest current order
    const maxOrder = product.images.reduce(
      (max: number, img: typeof product.images[number]) => Math.max(max, img.order),
      -1
    );

    // Create images
    const createdImages = await Promise.all(
      newImages.map(async (img: { url: string; alt?: string; is_primary?: boolean }, index: number) => {
        // If this is marked as primary, unset any existing primary
        if (img.is_primary) {
          await prisma.productImage.updateMany({
            where: { productId: id },
            data: { isPrimary: false },
          });
        }

        return prisma.productImage.create({
          data: {
            productId: id,
            url: img.url,
            alt: img.alt || "",
            isPrimary: img.is_primary || (currentImageCount === 0 && index === 0),
            order: maxOrder + index + 1,
          },
        });
      })
    );

    return successResponse(
      createdImages.map((img) => ({
        id: img.id,
        url: img.url,
        alt: img.alt,
        is_primary: img.isPrimary,
        order: img.order,
      }))
    );
  } catch (error) {
    console.error("Add product images error:", error);
    return serverErrorResponse();
  }
}

// PUT /api/products/[id]/images - Update all images (reorder, set primary, etc.)
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const body = await request.json();

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return notFoundResponse("Product not found");
    }

    if (!Array.isArray(body.images)) {
      return errorResponse("Images array is required");
    }

    if (body.images.length > MAX_IMAGES) {
      return errorResponse(`Maximum ${MAX_IMAGES} images allowed`);
    }

    // Delete all existing images and create new ones
    await prisma.productImage.deleteMany({
      where: { productId: id },
    });

    // Create new images
    const createdImages = await Promise.all(
      body.images.map(async (img: { url: string; alt?: string; is_primary?: boolean }, index: number) => {
        return prisma.productImage.create({
          data: {
            productId: id,
            url: img.url,
            alt: img.alt || "",
            isPrimary: img.is_primary || false,
            order: index,
          },
        });
      })
    );

    return successResponse(
      createdImages.map((img) => ({
        id: img.id,
        url: img.url,
        alt: img.alt,
        is_primary: img.isPrimary,
        order: img.order,
      }))
    );
  } catch (error) {
    console.error("Update product images error:", error);
    return serverErrorResponse();
  }
}

// DELETE /api/products/[id]/images - Delete specific image(s)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const imageId = searchParams.get("imageId");

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return notFoundResponse("Product not found");
    }

    if (imageId) {
      // Delete specific image
      const image = await prisma.productImage.findFirst({
        where: { id: imageId, productId: id },
      });

      if (!image) {
        return notFoundResponse("Image not found");
      }

      await prisma.productImage.delete({
        where: { id: imageId },
      });

      // If deleted image was primary, set first remaining image as primary
      if (image.isPrimary) {
        const firstImage = await prisma.productImage.findFirst({
          where: { productId: id },
          orderBy: { order: "asc" },
        });

        if (firstImage) {
          await prisma.productImage.update({
            where: { id: firstImage.id },
            data: { isPrimary: true },
          });
        }
      }
    } else {
      // Delete all images
      await prisma.productImage.deleteMany({
        where: { productId: id },
      });
    }

    return successResponse({ message: "Image(s) deleted successfully" });
  } catch (error) {
    console.error("Delete product images error:", error);
    return serverErrorResponse();
  }
}
