"use server";

import { signIn } from "@/lib/auth/config";
import { AuthError } from "next-auth";

export async function loginAction(
  prevState: string,
  formData: FormData
): Promise<string> {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: "/admin/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return "아이디 또는 비밀번호가 올바르지 않습니다.";
    }
    // NEXT_REDIRECT는 반드시 다시 throw
    throw error;
  }
  return "";
}
