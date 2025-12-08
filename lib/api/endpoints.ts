// API Endpoints Configuration
// Centralized endpoint definitions for Go backend

export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    ME: "/auth/me",
  },

  // Content Management
  PAGES: {
    LIST: "/pages",
    GET: (slug: string) => `/pages/${slug}`,
    CREATE: "/pages",
    UPDATE: (id: string) => `/pages/${id}`,
    DELETE: (id: string) => `/pages/${id}`,
  },

  // Sections (Hero, About, Services, etc.)
  SECTIONS: {
    LIST: "/sections",
    GET: (id: string) => `/sections/${id}`,
    BY_PAGE: (pageSlug: string) => `/sections/page/${pageSlug}`,
    CREATE: "/sections",
    UPDATE: (id: string) => `/sections/${id}`,
    DELETE: (id: string) => `/sections/${id}`,
    REORDER: "/sections/reorder",
  },

  // Products/Services
  PRODUCTS: {
    LIST: "/products",
    GET: (id: string) => `/products/${id}`,
    BY_CATEGORY: (categoryId: string) => `/products/category/${categoryId}`,
    CREATE: "/products",
    UPDATE: (id: string) => `/products/${id}`,
    DELETE: (id: string) => `/products/${id}`,
  },

  // Categories
  CATEGORIES: {
    LIST: "/categories",
    GET: (id: string) => `/categories/${id}`,
    CREATE: "/categories",
    UPDATE: (id: string) => `/categories/${id}`,
    DELETE: (id: string) => `/categories/${id}`,
  },

  // Media/Images
  MEDIA: {
    LIST: "/media",
    UPLOAD: "/media",
    DELETE: (id: string) => `/media/${id}`,
  },

  // Site Settings
  SETTINGS: {
    GET: "/settings",
    UPDATE: "/settings",
  },

  // Contact/Inquiries
  INQUIRIES: {
    LIST: "/inquiries",
    GET: (id: string) => `/inquiries/${id}`,
    CREATE: "/inquiries",
    UPDATE_STATUS: (id: string) => `/inquiries/${id}/status`,
    DELETE: (id: string) => `/inquiries/${id}`,
  },

  // SEO
  SEO: {
    GET: (pageSlug: string) => `/seo/${pageSlug}`,
    UPDATE: (pageSlug: string) => `/seo/${pageSlug}`,
  },
} as const;
