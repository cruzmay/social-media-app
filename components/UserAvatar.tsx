import Image from 'next/image';

interface UserAvatarProps {
  src: string;
  alt: string;
  size?: number;
}

export default function UserAvatar({ src, alt, size = 64 }: UserAvatarProps) {
  return (
    <div 
      className="rounded-full overflow-hidden flex-shrink-0 relative"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="w-full h-full object-cover"
        style={{ backgroundColor: '#f0f0f0' }}
      />
    </div>
  );
}
