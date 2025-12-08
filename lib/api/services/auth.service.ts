import { api } from "../client";
import { ENDPOINTS } from "../endpoints";
import type { LoginRequest, LoginResponse, User } from "@/types/api";

interface ApiSuccessResponse<T> {
  success: boolean;
  data: T;
}

export const authService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    try {
      // api.post already returns response.data, so this is the actual response body
      const result = await api.post<ApiSuccessResponse<LoginResponse>>(
        ENDPOINTS.AUTH.LOGIN,
        credentials
      );
      
      console.log("Login API result:", result);
      
      // result is already { success: true, data: {...} }
      const data = result.data;
      
      if (!data || !data.token) {
        throw new Error("Invalid response from server");
      }
      
      // Store token
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", data.token);
        if (data.refresh_token) {
          localStorage.setItem("refresh_token", data.refresh_token);
        }
      }
      
      return data;
    } catch (error) {
      console.error("Login service error:", error);
      throw error;
    }
  },

  logout: async (): Promise<void> => {
    try {
      await api.post(ENDPOINTS.AUTH.LOGOUT);
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("refresh_token");
      }
    }
  },

  getCurrentUser: async (): Promise<User> => {
    const result = await api.get<ApiSuccessResponse<User>>(ENDPOINTS.AUTH.ME);
    return result.data;
  },

  refreshToken: async (): Promise<LoginResponse> => {
    const refreshToken = typeof window !== "undefined" 
      ? localStorage.getItem("refresh_token") 
      : null;
    
    const result = await api.post<ApiSuccessResponse<LoginResponse>>(
      ENDPOINTS.AUTH.REFRESH,
      { refresh_token: refreshToken }
    );
    
    if (typeof window !== "undefined" && result.data.token) {
      localStorage.setItem("auth_token", result.data.token);
      if (result.data.refresh_token) {
        localStorage.setItem("refresh_token", result.data.refresh_token);
      }
    }
    
    return result.data;
  },

  isAuthenticated: (): boolean => {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem("auth_token");
  },

  getToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("auth_token");
  },
};
