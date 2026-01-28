'use client';

import type { User } from '@/types';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import UserAvatar from './UserAvatar';

export default function Navigation({ user }: { user: User | null }) {
  const pathname = usePathname();
  
  const isProfileActive = pathname === '/profile';
  const isPostsActive = pathname === '/posts' || pathname?.startsWith('/posts/');
  
  return (
    <nav className="flex gap-4 p-4 bg-white border-b border-gray-200 justify-between">
        <div className="flex items-center gap-2">
        <Link 
        href="/profile" 
        className={`px-4 py-2 no-underline rounded transition-all ${
          isProfileActive 
            ? 'text-blue-600 bg-blue-50' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
        }`}
      >
        Profile
      </Link>
      <Link 
        href="/posts" 
        className={`px-4 py-2 no-underline rounded transition-all ${
          isPostsActive 
            ? 'text-blue-600 bg-blue-50' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
        }`}
      >
        Feed
      </Link>
    </div>
      <div className="flex items-center gap-2">
        { user && (
          <>
            <UserAvatar src={user.avatar} alt={user.name} size={40} />
            <span className="text-sm text-gray-500">{user.username}</span>
          </>
        )}
      </div>
    </nav>
  );
}
