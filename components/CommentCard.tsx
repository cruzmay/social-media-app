import { Comment } from "@/types";
import UserAvatar from "./UserAvatar";

export default function CommentCard({ comment }: { comment: Comment }) {
    return (
        <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-4">
            <UserAvatar src={comment.author.avatar} alt={comment.author.name} size={48} />
            <div className="flex-1">
                <h3 className="text-lg font-semibold m-0 mb-0 text-gray-900">{comment.author.name}</h3>
                <p className="text-sm text-gray-500 m-0 p-0">{comment.author.username}</p>
            </div>
            </div>
            <p className="text-gray-700 mt-4">{comment.content}</p>
        </div>
    );
}