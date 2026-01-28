export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  description: string;
  friends: Friend[];
  coverImage: string;
}

export interface Friend {
  id: string;
  name: string;
  username: string;
  avatar: string;
}

export interface Post {
  id: string;
  authorId: string;
  author: Friend;
  content: string;
  createdAt: string;
  postImage: string;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  author: Friend;
  content: string;
  createdAt: string;
}