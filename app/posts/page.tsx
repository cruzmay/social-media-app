import { Post } from '@/types';
import PostCard from '@/components/PostCard';
import { getPosts } from '@/lib/fetchApi';

export default async function PostsPage() {


   const posts = await getPosts();

   if (!posts) {
        return (
            <>
                <div className="max-w-3xl mx-auto p-8">
                    <div className="text-center py-8 text-red-500">Error: {'Posts not found.'}</div>
                </div>
            </>
        );
    }

  return (
    <>
      <div className="max-w-3xl mx-auto p-8">
        <h1 className="text-3xl font-bold m-0 mb-8 text-gray-900">Posts</h1>
        <div className="flex flex-col gap-4">
          {posts.length === 0 ? (
            <p className="text-center py-12 text-gray-500">No posts available.</p>
          ) : (
            posts.map((post, index) => <PostCard key={post.id} post={post} priority={index === 0} />)
          )}
        </div>
      </div>
    </>
  );
}
