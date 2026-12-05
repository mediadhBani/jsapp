import { auth } from "@/auth";
import connectMongo from "@/libs/mongoose";
import Post from "@/models/Post";
import { Filter } from "bad-words";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { title, description } = await req.json();
    const boardId = req.nextUrl.searchParams.get("boardId");

    if (!title)
      return NextResponse.json({ error: "Title is required" }, { status: 500 });

    await connectMongo();
    const session = await auth();
    const filter = new Filter();

    const post = await Post.create({
      title: filter.clean(title),
      description: filter.clean(description),
      boardId: boardId,
      userId: session?.user?.id,
    });

    return NextResponse.json(post);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
