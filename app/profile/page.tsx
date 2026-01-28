import { User } from '@/types';
import UserAvatar from '@/components/UserAvatar';
import Image from 'next/image';
import { getPosts, getUser } from '@/lib/fetchApi';
import CreateNewPostButton from '@/components/createNewPostButton';
import PostCard from '@/components/PostCard';
import CreatePostForm from '@/components/CreatePostForm';

export default async function ProfilePage() {

const user = await getUser();
const posts = await getPosts();

const userPosts = posts?.filter((post) => post.authorId === user?.id);

  if (!user) {
    return (
      <>
        <div className="max-w-3xl mx-auto p-8">
          <div className="text-center py-8 text-red-500">Error: {'User not found.'}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto p-8">
        <div className="bg-white rounded-lg p-2 sm:p-8 shadow-sm">
        <div className="relative h-48 mb-4 bg-gray-200 rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100 animate-shimmer"></div>
            <Image src={user.coverImage} alt={user.name} fill className="object-cover w-full h-48 rounded-lg" placeholder="blur" blurDataURL={user.coverImage}  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 768px, 768px" loading="lazy" />
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center w-full gap-6 mb-8 justify-between">
            <div className="flex items-center gap-4">
                <UserAvatar src={user.avatar} alt={user.name} size={60} />
                <div className="flex-1">
                    <h2 className="text-2xl font-bold m-0 mb-2 text-gray-900">{user.name}</h2>
                    <p className="text-base text-gray-500 m-0">{user.username}</p>
                </div>
            </div>
            <CreateNewPostButton />
          </div>
          <div className="mb-8 pt-8 border-t border-gray-200">
            <p className="leading-relaxed text-gray-700">{user.description}</p>
          </div>
          <CreatePostForm user={user} />
          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold m-0 mb-4 text-gray-900">Posts ({userPosts.length})</h2>
            <div className="flex flex-col gap-4">
              {userPosts.map((post) => (
                <PostCard key={post.id} post={post} priority={false} />
              ))}
            </div>
          </div>
          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold m-0 mb-4 text-gray-900">Friends ({user.friends.length})</h2>
            <div className="flex flex-row flex-wrap gap-3">
              {user.friends.map((friend) => (
                <div key={friend.id} className="flex items-center gap-4 p-3 rounded-md transition-colors hover:bg-gray-50">
                  <UserAvatar src={friend.avatar} alt={friend.name} size={48} />
                  <div className="flex-1">
                    <p className="font-medium m-0 mb-1 text-gray-900">{friend.name}</p>
                    <p className="text-sm text-gray-500 m-0">{friend.username}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
