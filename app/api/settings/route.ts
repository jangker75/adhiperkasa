import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  unauthorizedResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

// Default settings structure
const DEFAULT_SETTINGS = {
  site_name: "CV. Adhi Perkasa Alumindo",
  tagline: "Spesialis Aluminium & Interior-Eksterior Rumah",
  description:
    "Perusahaan spesialis desain perumahan dan produk interior-eksterior rumah.",
  contact: {
    email: "",
    phone: "",
    whatsapp: "",
    address: "",
  },
  social: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    youtube: "",
  },
  business_hours: "",
  google_maps_embed: "",
};

// GET /api/settings - Get all settings
export async function GET() {
  try {
    const settings = await prisma.setting.findMany();

    // Build settings object from database
    const settingsObj: Record<string, unknown> = { ...DEFAULT_SETTINGS };

    for (const setting of settings) {
      settingsObj[setting.key] = setting.value;
    }

    return successResponse(settingsObj);
  } catch (error) {
    console.error("Get settings error:", error);
    return serverErrorResponse();
  }
}

// PUT /api/settings - Update settings
export async function PUT(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const body = await request.json();

    // Update each setting
    const updatePromises = Object.entries(body).map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        update: { value: value as object },
        create: { key, value: value as object },
      })
    );

    await Promise.all(updatePromises);

    // Fetch updated settings
    const settings = await prisma.setting.findMany();
    const settingsObj: Record<string, unknown> = { ...DEFAULT_SETTINGS };

    for (const setting of settings) {
      settingsObj[setting.key] = setting.value;
    }

    return successResponse(settingsObj);
  } catch (error) {
    console.error("Update settings error:", error);
    return serverErrorResponse();
  }
}
