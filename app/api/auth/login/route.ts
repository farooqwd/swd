// app/api/auth/login/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // Replace with your real user validation
  if (email === "user@example.com" && password === "password") {
    const res = NextResponse.json({ success: true });
    res.cookies.set("auth-token", "yourTokenHere", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });
    return res;
  }

  return NextResponse.json({ success: false }, { status: 401 });
}
