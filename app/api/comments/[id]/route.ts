import { mockPosts } from "@/mocks/data";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
    const { id } = await params;
    const comments = mockPosts.find((p) => p.id === id)?.comments;
    if (!comments) {
            return NextResponse.json({ error: 'Comments not found' }, { status: 404 });
        }
        return NextResponse.json(comments);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to get comments' }, { status: 500 });
    }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
    const { id } = await params;
    const body = await request.json();
    const comment = {
        id: crypto.randomUUID(),
        author: body.author,
        content: body.content,
        createdAt: new Date().toISOString(),
    };

    const findPost = mockPosts.find((p) => p.id === id);

    if (!findPost) {
        return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    findPost.comments = findPost.comments || [];
    findPost.comments.push(comment);

    revalidatePath(`/posts/${id}`);

        return NextResponse.json(comment, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to post comment' }, { status: 500 });
    }
}