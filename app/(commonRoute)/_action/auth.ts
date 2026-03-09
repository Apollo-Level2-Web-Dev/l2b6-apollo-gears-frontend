"use server";

import { cookies } from "next/headers";

export async function loginAction(preState: any, fromData: any) {
  try {
    const email = fromData.get("email");
    const password = fromData.get("password");
    if (!email || !password) {
      throw new Error("email and password is required");
    }

    const response = await fetch("http://localhost:5000/api/v1/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
      cache: "no-cache",
    });

    const result = await response.json();
    if (!response.ok) {
      return { success: false, message: result.message || "Login failed" };
    }
    const { accessToken, refreshToken } = result.data;
    const cookieOptions = await cookies();

    cookieOptions.set("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
    });
    cookieOptions.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
    });

    return {
      success: true,
      message: "Login successful",
    };
  } catch (error) {
    console.log(error);
  }
}
