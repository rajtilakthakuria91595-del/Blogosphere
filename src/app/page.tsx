import { getPosts, getUserById } from '@/lib/data';
import { PostCard } from '@/components/PostCard';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="w-full max-w-7xl">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Welcome to Blogosphere
        </h1>
        <p className="mt-4 text-lg text-muted-foreground md:text-xl">
          Exploring ideas, stories, and conversations from our community.
        </p>
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {posts.map(async (post) => {
            const author = await getUserById(post.userId);
            if (!author) return null;
            return <PostCard key={post.id} post={post} author={author} />;
          })}
        </div>
      ) : (
        <Alert className="mx-auto max-w-md">
          <Info className="h-4 w-4" />
          <AlertTitle>No Posts Yet</AlertTitle>
          <AlertDescription>
            It looks a bit empty here. Why not be the first to create a post?
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
