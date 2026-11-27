import { NextResponse } from "next/server";
import type { Post } from "@/lib/types";

const EXTERNAL_API_URL = "https://jsonplaceholder.typicode.com/posts";

export const revalidate = 300;

export async function GET() {
  try {
    const response = await fetch(EXTERNAL_API_URL, {
      next: { revalidate },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: `External API responded with status ${response.status}.`,
        },
        { status: 502 },
      );
    }

    const data: Post[] = await response.json();

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Failed to fetch external posts:", error);

    return NextResponse.json(
      { success: false, message: "Unable to reach the external API." },
      { status: 500 },
    );
  }
}
