// src/app/api/user-data/route.js
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = {
    message: `Hello ${session.user.name || session.user.email}`,
    items: [{ id: 1, name: "Private A" }, { id: 2, name: "Private B" }]
  };

  return NextResponse.json({ data });
}
