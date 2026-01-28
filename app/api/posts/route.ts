import { NextResponse } from 'next/server';
import { mockPosts } from '@/mocks/data';
import { revalidatePath } from 'next/cache';

export async function GET() {
  return NextResponse.json(mockPosts);
}


export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    if (!body.content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    if (!body.authorId || !body.author) {
      return NextResponse.json({ error: 'Author information is required' }, { status: 400 });
    }

    const newPost = {
      id: crypto.randomUUID(),
      authorId: body.authorId,
      author: body.author,
      content: body.content,
      createdAt: new Date().toISOString(),
      postImage: body.postImage || 'https://images.pexels.com/photos/10000000/pexels-photo-10000000.jpeg',
      comments: [],
    };
    
    mockPosts.unshift(newPost);

    revalidatePath('/posts');
    revalidatePath('/profile');
    revalidatePath(`/posts/${newPost.id}`);

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}