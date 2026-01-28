import { cache } from 'react';
import { User, Post, Comment } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = { cache: 'no-store' }
): Promise<{ response: T | null; error: string | null }> {

let response: T | null = null;
let error: string | null = null;

  try {     
    const responseApi = await fetch(`${API_BASE}${endpoint}`, options);
    if (!responseApi.ok) {
      throw new Error(`API error: ${responseApi.statusText}`);
    }
    response = await responseApi.json();
  } catch (err) {
    error = (err as Error).message;
  }
  return { response: (response as T) || null , error };
}

export const getUser = cache(async (): Promise<User | null> => {
  const { response, error } = await fetchAPI<User>('/me');
  return error ? null : response;
});

export const getPosts = async (): Promise<Post[]> => {
  const { response, error } = await fetchAPI<Post[]>('/posts', { cache: 'no-store' });
  return error ? [] : (response || []);
};

export const getPost = async (id: string): Promise<Post | null> => {
  const { response, error } = await fetchAPI<Post>(`/posts/${id}`, { cache: 'no-store' });
  return error ? null : response;
};

export const getComments = async (postId: string): Promise<Comment[]> => {
  const { response, error } = await fetchAPI<Comment[]>(`/comments/${postId}`, { cache: 'no-store' });
  return error ? [] : (response || []);
};