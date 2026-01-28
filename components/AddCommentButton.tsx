'use client';
import { useAddNewComment } from "@/context/addNewCommentContext";

export default function AddCommentButton() {
const { isCommentFormOpen, setIsCommentFormOpen } = useAddNewComment();
    return (
        <button onClick={() => setIsCommentFormOpen(!isCommentFormOpen)} className="px-4 w-full sm:w-auto text-sm py-2 bg-blue-600 text-white rounded-md font-medium cursor-pointer transition-colors hover:bg-blue-500">
            Add Comment
        </button>
    );
}