import { NextResponse } from 'next/server';
import { mockUser } from '@/mocks/data';

export async function GET() {
  try {
    return NextResponse.json(mockUser);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get user' }, { status: 500 });
  }
}
