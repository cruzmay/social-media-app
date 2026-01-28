'use client';
import { useRouter } from 'next/navigation';

interface PostButtonProps {
    routerBack?: boolean;
    pushPath?: string;
    label?: string;
}


export default function PostButton({ routerBack = false, pushPath = '/posts', label = 'back' }: PostButtonProps) {
    const router = useRouter();
    
    const handleClick = () => {
        if (routerBack) {
            router.back();
        } else {
            router.push(pushPath);
        }
    }
    return (
          <button 
          onClick={handleClick} 
          className="mb-8 px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-md font-medium cursor-pointer transition-colors hover:bg-blue-50"
        >
          {label}
        </button>
    );
}