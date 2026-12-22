import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getPostBySlug } from "@/lib/blog/data";

// Fetch comments
export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const comments = await db.blogComment.findMany({
      where: {
        post: { slug },
        parentId: null, // Get top-level comments
        isApproved: true,
      },
      include: {
        replies: {
          where: { isApproved: true },
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Public feed: hide email addresses, and return userId only to its owner,
    // because that id is what allows a comment to be edited or deleted.
    const viewerId = req.headers.get("x-comment-user");
    const toPublic = <T extends { userId: string | null; authorEmail: string | null }>(comment: T) => ({
      ...comment,
      authorEmail: null,
      userId: viewerId && comment.userId === viewerId ? comment.userId : null,
    });

    return NextResponse.json(
      comments.map((comment) => ({
        ...toPublic(comment),
        replies: comment.replies.map(toPublic),
      })),
    );
  } catch (error) {
    console.error("Fetch comments error:", error);
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
  }
}

// Add comment
export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = await req.json();
    const { authorName, authorEmail, content, parentId, userId } = body;
    const cleanAuthorName = typeof authorName === "string" ? authorName.trim() : "";
    const cleanAuthorEmail = typeof authorEmail === "string" ? authorEmail.trim() : "";
    const cleanContent = typeof content === "string" ? content.trim().slice(0, 5000) : "";

    if (!cleanAuthorName || !cleanContent) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Static blog posts may not be synced to the database yet. Upsert the
    // current post on demand so comment submission works for newly added posts.
    let post = await db.blogPost.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!post) {
      const staticPost = getPostBySlug(slug);

      if (!staticPost) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }

      post = await db.blogPost.create({
        data: {
          slug: staticPost.slug,
          title: staticPost.title,
          excerpt: staticPost.excerpt,
          author: staticPost.author.name,
          image: staticPost.featuredImage,
          isPublished: true,
          publishedAt: new Date(staticPost.publishDate),
          tags: staticPost.tags as unknown as Prisma.InputJsonValue,
          views: staticPost.views,
        },
        select: { id: true },
      });
    }

    if (parentId) {
      const parent = await db.blogComment.findFirst({
        where: {
          id: parentId,
          postId: post.id,
          parentId: null,
        },
        select: { id: true },
      });

      if (!parent) {
        return NextResponse.json({ error: "Parent comment not found" }, { status: 404 });
      }
    }

    const comment = await db.blogComment.create({
      data: {
        postId: post.id,
        authorName: cleanAuthorName,
        authorEmail: cleanAuthorEmail || null,
        userId: typeof userId === "string" ? userId : null,
        content: cleanContent,
        parentId: parentId || null,
      },
    });

    return NextResponse.json(comment);
  } catch (error) {
    console.error("Add comment error:", error);
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 });
  }
}
