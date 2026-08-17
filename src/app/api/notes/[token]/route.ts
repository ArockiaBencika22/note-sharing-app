import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

type Props = {
  params: Promise<{
    token: string;
  }>;
};

export async function POST(request: Request, { params }: Props) {
  try {
    const { token } = await params;
    const body = await request.json();

    const password = body.password;

    const note = await prisma.note.findUnique({
      where: {
        shareToken: token,
      },
    });

    if (!note) {
      return NextResponse.json(
        { error: "Note not found" },
        { status: 404 }
      );
    }

    // Check expiry
    if (new Date() > note.expiresAt) {
      return NextResponse.json(
        { error: "This note has expired" },
        { status: 410 }
      );
    }

    // Check one-time access
    if (note.shareType === "ONE_TIME" && note.isUsed) {
      return NextResponse.json(
        { error: "This note has already been viewed" },
        { status: 410 }
      );
    }

    // Check password
    if (note.accessType === "PASSWORD") {
      if (!password || !note.passwordHash) {
        return NextResponse.json(
          { error: "Password is required" },
          { status: 401 }
        );
      }

      const isValid = await bcrypt.compare(
        password,
        note.passwordHash
      );

      if (!isValid) {
        return NextResponse.json(
          { error: "Incorrect password" },
          { status: 401 }
        );
      }
    }

    // Mark one-time note as used
    if (note.shareType === "ONE_TIME") {
      await prisma.note.update({
        where: {
          id: note.id,
        },
        data: {
          isUsed: true,
          viewCount: {
            increment: 1,
          },
        },
      });
    } else {
      await prisma.note.update({
        where: {
          id: note.id,
        },
        data: {
          viewCount: {
            increment: 1,
          },
        },
      });
    }

    return NextResponse.json({
      title: note.title,
      content: note.content,
      expiresAt: note.expiresAt,
      shareType: note.shareType,
    });
  } catch (error) {
    console.error("Access note error:", error);

    return NextResponse.json(
      { error: "Failed to access note" },
      { status: 500 }
    );
  }
}