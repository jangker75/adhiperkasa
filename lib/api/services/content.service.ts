import { api } from "../client";
import { ENDPOINTS } from "../endpoints";
import type {
  ApiResponse,
  PaginatedResponse,
  Page,
  Section,
  Product,
  Category,
  CreatePageRequest,
  UpdatePageRequest,
  CreateSectionRequest,
  UpdateSectionRequest,
  CreateProductRequest,
  UpdateProductRequest,
  CreateCategoryRequest,
  UpdateCategoryRequest,
} from "@/types/api";

// Pages Service
export const pagesService = {
  getAll: async (): Promise<Page[]> => {
    const response = await api.get<ApiResponse<Page[]>>(ENDPOINTS.PAGES.LIST);
    return response.data;
  },

  getBySlug: async (slug: string): Promise<Page> => {
    const response = await api.get<ApiResponse<Page>>(ENDPOINTS.PAGES.GET(slug));
    return response.data;
  },

  create: async (data: CreatePageRequest): Promise<Page> => {
    const response = await api.post<ApiResponse<Page>>(ENDPOINTS.PAGES.CREATE, data);
    return response.data;
  },

  update: async (id: string, data: UpdatePageRequest): Promise<Page> => {
    const response = await api.put<ApiResponse<Page>>(ENDPOINTS.PAGES.UPDATE(id), data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(ENDPOINTS.PAGES.DELETE(id));
  },
};

// Sections Service
export const sectionsService = {
  getAll: async (): Promise<Section[]> => {
    const response = await api.get<ApiResponse<Section[]>>(ENDPOINTS.SECTIONS.LIST);
    return response.data;
  },

  getById: async (id: string): Promise<Section> => {
    const response = await api.get<ApiResponse<Section>>(ENDPOINTS.SECTIONS.GET(id));
    return response.data;
  },

  getByPage: async (pageSlug: string): Promise<Section[]> => {
    const response = await api.get<ApiResponse<Section[]>>(
      ENDPOINTS.SECTIONS.BY_PAGE(pageSlug)
    );
    return response.data;
  },

  create: async (data: CreateSectionRequest): Promise<Section> => {
    const response = await api.post<ApiResponse<Section>>(ENDPOINTS.SECTIONS.CREATE, data);
    return response.data;
  },

  update: async (id: string, data: UpdateSectionRequest): Promise<Section> => {
    const response = await api.put<ApiResponse<Section>>(
      ENDPOINTS.SECTIONS.UPDATE(id),
      data
    );
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(ENDPOINTS.SECTIONS.DELETE(id));
  },

  reorder: async (sectionIds: string[]): Promise<void> => {
    await api.post(ENDPOINTS.SECTIONS.REORDER, { section_ids: sectionIds });
  },
};

// Products Service
export const productsService = {
  getAll: async (page = 1, perPage = 10): Promise<PaginatedResponse<Product>> => {
    const response = await api.get<{ success: boolean; data: PaginatedResponse<Product> }>(ENDPOINTS.PRODUCTS.LIST, {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await api.get<{ success: boolean; data: Product }>(ENDPOINTS.PRODUCTS.GET(id));
    return response.data;
  },

  getByCategory: async (categoryId: string): Promise<Product[]> => {
    const response = await api.get<{ success: boolean; data: Product[] }>(
      ENDPOINTS.PRODUCTS.BY_CATEGORY(categoryId)
    );
    return response.data;
  },

  create: async (data: CreateProductRequest): Promise<Product> => {
    const response = await api.post<{ success: boolean; data: Product }>(ENDPOINTS.PRODUCTS.CREATE, data);
    return response.data;
  },

  update: async (id: string, data: UpdateProductRequest): Promise<Product> => {
    const response = await api.put<{ success: boolean; data: Product }>(
      ENDPOINTS.PRODUCTS.UPDATE(id),
      data
    );
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(ENDPOINTS.PRODUCTS.DELETE(id));
  },
};

// Categories Service
export const categoriesService = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get<ApiResponse<Category[]>>(ENDPOINTS.CATEGORIES.LIST);
    return response.data;
  },

  getById: async (id: string): Promise<Category> => {
    const response = await api.get<ApiResponse<Category>>(ENDPOINTS.CATEGORIES.GET(id));
    return response.data;
  },

  create: async (data: CreateCategoryRequest): Promise<Category> => {
    const response = await api.post<ApiResponse<Category>>(
      ENDPOINTS.CATEGORIES.CREATE,
      data
    );
    return response.data;
  },

  update: async (id: string, data: UpdateCategoryRequest): Promise<Category> => {
    const response = await api.put<ApiResponse<Category>>(
      ENDPOINTS.CATEGORIES.UPDATE(id),
      data
    );
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(ENDPOINTS.CATEGORIES.DELETE(id));
  },
};
