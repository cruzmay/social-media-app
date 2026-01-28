import { NextResponse } from 'next/server';
import { mockPosts } from '@/mocks/data';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const post = mockPosts.find((p) => p.id === params.id);
    
    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get post' }, { status: 500 });
  }
}
