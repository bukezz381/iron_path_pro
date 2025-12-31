export type UserRole = "trainer" | "client";
export interface User { id: string; email: string; role: UserRole; }
export interface ApiResponse<T> { success: boolean; data?: T; error?: string; }
