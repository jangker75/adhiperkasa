// API Response Types
// Type definitions for Go backend API responses

// Base response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    total_pages: number;
  };
}

// Authentication
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
  avatar?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  refresh_token?: string;
  expires_at: string;
}

// Pages
export interface Page {
  id: string;
  title: string;
  slug: string;
  description?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

// Sections
export interface Section {
  id: string;
  page_id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string;
  data: Record<string, unknown>;
  order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export type SectionType =
  | "hero"
  | "about"
  | "services"
  | "products"
  | "gallery"
  | "testimonials"
  | "contact"
  | "cta"
  | "features"
  | "team"
  | "faq"
  | "custom";

// Products
export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  category_id: string;
  category?: Category;
  images: ProductImage[];
  features?: string[];
  specifications?: Record<string, string>;
  is_featured: boolean;
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  is_primary: boolean;
  order: number;
}

// Categories
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent_id?: string;
  order: number;
  created_at: string;
  updated_at: string;
}

// Media
export interface Media {
  id: string;
  filename: string;
  url: string;
  type: "image" | "video" | "document";
  size: number;
  mime_type: string;
  alt?: string;
  created_at: string;
}

// Site Settings
export interface SiteSettings {
  site_name: string;
  tagline?: string;
  description?: string;
  logo?: string;
  favicon?: string;
  contact: {
    email?: string;
    phone?: string;
    whatsapp?: string;
    address?: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
  business_hours?: string;
  google_maps_embed?: string;
}

// Inquiries/Contact Form
export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  created_at: string;
  updated_at: string;
}

// SEO
export interface SEOData {
  title: string;
  description?: string;
  keywords?: string[];
  og_title?: string;
  og_description?: string;
  og_image?: string;
  canonical_url?: string;
  no_index?: boolean;
}

// Form types for creating/updating
export interface CreatePageRequest {
  title: string;
  slug: string;
  description?: string;
}

export interface UpdatePageRequest extends Partial<CreatePageRequest> {
  is_published?: boolean;
}

export interface CreateSectionRequest {
  page_id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string;
  data?: Record<string, unknown>;
  order?: number;
}

export interface UpdateSectionRequest extends Partial<CreateSectionRequest> {
  is_visible?: boolean;
}

export interface CreateProductRequest {
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  category_id: string;
  features?: string[];
  specifications?: Record<string, string>;
  is_featured?: boolean;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  is_published?: boolean;
  order?: number;
}

export interface CreateCategoryRequest {
  name: string;
  slug: string;
  description?: string;
  parent_id?: string;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {
  order?: number;
}

export interface CreateInquiryRequest {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}
