import type { Post } from '@/types';
import UserAvatar from '@/components/UserAvatar';
import PostButton from '@/components/PostButton';
import Image from 'next/image';
import { getComments, getPost, getUser } from '@/lib/fetchApi';
import CommentCard from '@/components/CommentCard';
import AddCommentButton from '@/components/AddCommentButton';
import AddCommentForm from '@/components/AddCommentForm';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {


  const post = await getPost((await params).id);
  const user = await getUser();

    
  if (!post) {
    return (
      <>
        <div className="max-w-3xl mx-auto p-8">
          <div className="text-center py-8 text-red-500 mb-4">Error: {'Post not found.'}</div>
          <PostButton pushPath="/posts" label="Back to feed" />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto p-8">
        <PostButton routerBack={true} label="← Back" />
        <div className="bg-white rounded-lg shadow-sm">
         <div className="relative h-80 mb-4">
            <Image 
            src={post.postImage} 
            alt={post.author.name} 
            fill
            className="object-cover rounded-lg"  
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 768px, 768px"
            priority={true} 
            />
          </div>
          <div className="p-8"> 
          <div className="flex items-center gap-4 mb-4">
            <UserAvatar src={post.author.avatar} alt={post.author.name} size={64} />
            <div className="flex-1">
              <h2 className="text-xl font-semibold m-0 mb-1 text-gray-900">{post.author.name}</h2>
              <p className="text-sm text-gray-500 m-0">{post.author.username}</p>
            </div>
          </div>
          <time className="block text-sm text-gray-400 mb-6">{formatDate(post.createdAt)}</time>
          <div className="pt-6 border-t border-gray-200">
            <p className="leading-loose text-gray-700 text-lg whitespace-pre-wrap m-0">{post.content}</p>
          </div>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-200"> 
            <h2 className="text-xl font-semibold m-0 mb-4 text-gray-900">Comments ({post.comments?.length || 0})</h2>
            <AddCommentButton />
            <div className="flex flex-col gap-4">
                {post.comments?.map((comment) => (
                    <CommentCard key={comment.id} comment={comment} />
                ))}
            </div>
            <AddCommentForm userData={user} />
        </div>
      </div>
    </>
  );
}
