# Social Media App

Next.js (App Router) application that demonstrates clean architecture and frontend development best practices.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Next.js API Routes** with mock data
- **Tailwind CSS** for styling
- **Organized architecture** with clear separation of responsibilities

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## API Routes

The application includes the following API Routes that return mock data:

- `GET /api/me` - Gets current user information
- `GET /api/posts` - Gets list of posts
- `POST /api/posts` - Creates a new post
- `GET /api/posts/[id]` - Gets a specific post
- `GET /api/comments/[id]` - Gets comments for a post (where `id` is the post id)
- `POST /api/comments/[id]` - Adds a comment to a post (where `id` is the post id)

These routes are implemented as Next.js API Routes and can be easily replaced with real database connections in the future.

## Pages

- `/profile` - User profile with personal information and friends list
- `/posts` - Friends posts feed
- `/posts/[id]` - Detailed view of a specific post

## Technologies

- Next.js 14 (App Router)
- React 18
- TypeScript
- Next.js API Routes
- Tailwind CSS
