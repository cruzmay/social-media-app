import { Comment, Friend, Post, User } from "@/types";

declare global {
  var __mockPosts: Post[] | undefined;
}

export const mockFriends: { [key: string]: Friend } = {
  '2': {
    id: '2',
    name: 'María García',
    username: '@mariag',
    avatar: 'https://images.pexels.com/photos/7275385/pexels-photo-7275385.jpeg',
  },
  '3': {
    id: '3',
    name: 'Carlos Rodríguez',
    username: '@carlosr',
    avatar: 'https://images.pexels.com/photos/6274712/pexels-photo-6274712.jpeg',
  },
  '4': {
    id: '4',
    name: 'Ana Martínez',
    username: '@anam',
    avatar: 'https://images.pexels.com/photos/4420634/pexels-photo-4420634.jpeg',
  },
};

export const mockUser: User = {
    id: '1',
    name: 'Juan Pérez',
    username: '@juanperez',
    avatar: 'https://images.pexels.com/photos/5490276/pexels-photo-5490276.jpeg',
    description: 'Passionate traveler, adventure lover and enthusiast of new cultures. Always ready to share experiences.',
    friends: [mockFriends['2'], mockFriends['3'], mockFriends['4']],
    coverImage: 'https://images.pexels.com/photos/10000019/pexels-photo-10000019.jpeg',
  };

export const mockComments: Comment[] = [
  {
    id: '1',
    author: mockFriends['2'],
    content: 'Great post! I loved it.',
    createdAt: '2026-01-15T10:30:00Z',
  },
  {
    id: '2',
    author: mockFriends['3'],
    content: 'I agree with you. I loved it too.',
    createdAt: '2026-01-15T10:30:00Z',
  },    
  {
    id: '3',
    author: mockFriends['4'],
    content: 'I disagree with you. I didn\'t like it at all.',
    createdAt: '2026-01-15T10:30:00Z',
  },
];
const initialMockPosts: Post[] = [
  {
    id: '1',
    authorId: '2',
    author: mockFriends['2'],
    content: 'Just arrived in Paris! The City of Light never disappoints. If anyone is around, it would be great to meet up!',
    createdAt: '2026-01-15T10:30:00Z',
    postImage: 'https://images.pexels.com/photos/10000000/pexels-photo-10000000.jpeg',
    comments: [ mockComments[0], mockComments[1] ],
  },
  {
    id: '2',
    authorId: '3',
    author: mockFriends['3'],
    content: 'Sharing my experience in Tokyo. Japanese culture is incredible, the food is delicious and the people are very friendly. I will definitely come back.',
    createdAt: '2026-01-14T15:45:00Z',
    postImage: 'https://images.pexels.com/photos/10000005/pexels-photo-10000005.jpeg',
    comments: [ mockComments[2] ],
  },
  {
    id: '3',
    authorId: '4',
    author: mockFriends['4'],
    content: 'New Zealand is a paradise. The mountains, the lakes, everything is impressive. If you\'re looking for adventure, this is the place.',
    createdAt: '2026-01-13T09:20:00Z',
    postImage: 'https://images.pexels.com/photos/10000006/pexels-photo-10000006.jpeg',
    comments: [ mockComments[0], mockComments[2] ],
  },
  {
    id: '4',
    authorId: '2',
    author: mockFriends['2'],
    content: 'Recommendation: if you come to Barcelona, don\'t miss the sunset from Park Güell. It\'s magical.',
    createdAt: '2026-01-12T18:00:00Z',
    postImage: 'https://images.pexels.com/photos/10000007/pexels-photo-10000007.jpeg',
    comments: [ mockComments[0], mockComments[2] ],
  },
  {
    id: '5',
    authorId: '3',
    author: mockFriends['3'],
    content: 'After 3 months of travel, I\'m returning home with a heart full of memories and new friendships. Thanks to everyone who hosted me.',
    createdAt: '2026-01-11T12:15:00Z',
    postImage: 'https://images.pexels.com/photos/10000008/pexels-photo-10000008.jpeg',
    comments: [ mockComments[1], mockComments[2] ],
  },
  {
    id: '6',
    authorId: '1',
    author: mockUser,
    content: 'Just arrived in Tokyo! The City of Light never disappoints. If anyone is around, it would be great to meet up! I\'m going to the Shibuya Crossing tomorrow, anyone wants to join?',
    createdAt: '2026-01-15T10:30:00Z',
    postImage: 'https://images.pexels.com/photos/10000009/pexels-photo-10000009.jpeg',
    comments: [],
  },
];

export const mockPosts: Post[] = globalThis.__mockPosts ?? (globalThis.__mockPosts = initialMockPosts);
