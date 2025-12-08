import { successResponse } from "@/lib/auth/utils";

export async function POST() {
  // In a stateless JWT setup, logout is handled client-side
  // by removing the token from localStorage
  return successResponse({ message: "Logged out successfully" });
}
