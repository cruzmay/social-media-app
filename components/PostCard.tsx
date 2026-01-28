import Link from 'next/link';
import { Post } from '@/types';
import UserAvatar from './UserAvatar';
import Image from 'next/image';

interface PostCardProps {
  post: Post;
  priority?: boolean;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long', 
    day: 'numeric',
  });
}

export default function PostCard({ post, priority = false }: PostCardProps) {
  return (
    <Link 
      href={`/posts/${post.id}`} 
      className="block border border-gray-200 rounded-lg bg-white no-underline text-inherit transition-all hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
    >
     <div className="relative h-80 mb-4 bg-gray-200 rounded-lg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100 animate-shimmer"></div>
      <Image
        key={post.id}
        src={post.postImage} 
        alt={`Post image for ${post.author.name}`} 
        fill 
        className="object-cover rounded-lg"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 768px, 768px"
        />
      </div>
      <div className="flex items-center gap-4 mb-4 px-5">
        <UserAvatar src={post.author.avatar} alt={post.author.name} size={48} />
        <div className="flex-1 flex flex-col">
          <h3 className="m-0 text-base font-semibold text-gray-900">{post.author.name}</h3>
          <span className="text-sm text-gray-500">{post.author.username}</span>
        </div>
        <time className="text-sm text-gray-400">{formatDate(post.createdAt)}</time>
      </div>
      <p className="m-0 p-5 leading-relaxed text-gray-700 whitespace-pre-wrap">{post.content}</p>
    </Link>
  );
}
