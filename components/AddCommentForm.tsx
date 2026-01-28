'use client';
import { useAddNewComment } from "@/context/addNewCommentContext";
import { getUser } from "@/lib/fetchApi";
import { Comment, Friend, User } from "@/types";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function AddCommentForm({ userData }: { userData: User | null }) {

    const params = useParams();
    const router = useRouter();
    const { isCommentFormOpen, setIsCommentFormOpen } = useAddNewComment();
    const [commentContent, setCommentContent] = useState<string>('');

    
    const postComments = async (content: Comment) => {
    try {
        const response = await fetch(`/api/comments/${params?.id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(content),
        });
        if (!response.ok) {
            throw new Error('Failed to post comment');
        }
        return response.json();
    } catch (error) {
        console.error('Error posting comment:', error);
    }
    }



    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!userData) {
            return;
        }

        const content: Comment = {
            id: crypto.randomUUID() as string,
            author: {
                id: userData.id,
                name: userData.name,
                username: userData.username,
                avatar: userData.avatar,
            },
            content: commentContent,
            createdAt: new Date().toISOString(),
        };

        postComments(content).then((resp) => {
            if (resp) {
                setCommentContent('');
                setIsCommentFormOpen(false);
                router.refresh();
            }
        });
    };

    if (!isCommentFormOpen) return null;

    if (isCommentFormOpen) {
        return (
            <>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
                <textarea name="content" placeholder="Add a comment" required className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" value={commentContent} onChange={(e) => setCommentContent(e.target.value)} />
                <button className="px-4 w-full sm:w-auto text-sm py-2 bg-blue-600 text-white rounded-md font-medium cursor-pointer transition-colors hover:bg-blue-500" type="submit">Add Comment</button>
            </form>
            </>
        );
    }
    
}