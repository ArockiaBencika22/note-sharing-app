import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      title,
      content,
      expiresAt,
      shareType,
      accessType,
      password,
    } = body;

    if (!title || !content || !expiresAt || !shareType || !accessType) {
      return NextResponse.json(
        { error: "Required fields are missing" },
        { status: 400 }
      );
    }

    if (new Date(expiresAt) <= new Date()) {
      return NextResponse.json(
        { error: "Expiry time must be in the future" },
        { status: 400 }
      );
    }

    if (accessType === "PASSWORD" && !password) {
      return NextResponse.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }

    const passwordHash =
      accessType === "PASSWORD"
        ? await bcrypt.hash(password, 10)
        : null;

    const shareToken = crypto.randomUUID();

    const note = await prisma.note.create({
      data: {
        title,
        content,
        expiresAt: new Date(expiresAt),
        shareType,
        accessType,
        passwordHash,
        shareToken,
      },
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error("Create note error:", error);

    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}