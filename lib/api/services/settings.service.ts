import { api } from "../client";
import { ENDPOINTS } from "../endpoints";
import type {
  ApiResponse,
  SiteSettings,
  SEOData,
  Media,
  Inquiry,
  CreateInquiryRequest,
  PaginatedResponse,
} from "@/types/api";

// Settings Service
export const settingsService = {
  get: async (): Promise<SiteSettings> => {
    const response = await api.get<ApiResponse<SiteSettings>>(ENDPOINTS.SETTINGS.GET);
    return response.data;
  },

  update: async (data: Partial<SiteSettings>): Promise<SiteSettings> => {
    const response = await api.put<ApiResponse<SiteSettings>>(
      ENDPOINTS.SETTINGS.UPDATE,
      data
    );
    return response.data;
  },
};

// SEO Service
export const seoService = {
  getByPage: async (pageSlug: string): Promise<SEOData> => {
    const response = await api.get<ApiResponse<SEOData>>(ENDPOINTS.SEO.GET(pageSlug));
    return response.data;
  },

  update: async (pageSlug: string, data: SEOData): Promise<SEOData> => {
    const response = await api.put<ApiResponse<SEOData>>(
      ENDPOINTS.SEO.UPDATE(pageSlug),
      data
    );
    return response.data;
  },
};

// Media Service
export const mediaService = {
  getAll: async (): Promise<Media[]> => {
    const response = await api.get<ApiResponse<Media[]>>(ENDPOINTS.MEDIA.LIST);
    return response.data;
  },

  upload: async (file: File, alt?: string): Promise<Media> => {
    const formData = new FormData();
    formData.append("file", file);
    if (alt) formData.append("alt", alt);

    const response = await api.post<ApiResponse<Media>>(ENDPOINTS.MEDIA.UPLOAD, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  uploadMultiple: async (files: File[]): Promise<Media[]> => {
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    const response = await api.post<ApiResponse<Media[]>>(
      ENDPOINTS.MEDIA.UPLOAD,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(ENDPOINTS.MEDIA.DELETE(id));
  },
};

// Inquiries Service
export const inquiriesService = {
  getAll: async (page = 1, perPage = 10): Promise<PaginatedResponse<Inquiry>> => {
    const response = await api.get<{ success: boolean; data: PaginatedResponse<Inquiry> }>(ENDPOINTS.INQUIRIES.LIST, {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  getById: async (id: string): Promise<Inquiry> => {
    const response = await api.get<{ success: boolean; data: Inquiry }>(ENDPOINTS.INQUIRIES.GET(id));
    return response.data;
  },

  create: async (data: CreateInquiryRequest): Promise<Inquiry> => {
    const response = await api.post<{ success: boolean; data: Inquiry }>(ENDPOINTS.INQUIRIES.CREATE, data);
    return response.data;
  },

  updateStatus: async (
    id: string,
    status: Inquiry["status"]
  ): Promise<Inquiry> => {
    const response = await api.patch<{ success: boolean; data: Inquiry }>(
      ENDPOINTS.INQUIRIES.UPDATE_STATUS(id),
      { status }
    );
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(ENDPOINTS.INQUIRIES.DELETE(id));
  },
};
