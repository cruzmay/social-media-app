import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { getUser } from '@/lib/fetchApi';
import { CreatePostProvider } from '@/context/addNewPostContext';
import { AddNewCommentProvider } from '@/context/addNewCommentContext';

export const metadata: Metadata = {
  title: 'Couchsurfing App',
  description: 'Social network application for travelers',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

 const user = await getUser();
    
  return (
    <html lang="en">
      <body>
        <CreatePostProvider>
            <AddNewCommentProvider>
              <Navigation user={user || null} />
              {children}
              <Footer />
            </AddNewCommentProvider>
        </CreatePostProvider>
      </body>
    </html>
  );
}
