import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { getPostById, getUserById } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { deletePostAction } from '@/lib/actions';
import { Pencil, Trash2 } from 'lucide-react';

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPostById(params.id);
  if (!post) {
    notFound();
  }

  const author = await getUserById(post.userId);
  if (!author) {
    notFound();
  }

  const currentUser = await getCurrentUser();
  const isAuthor = currentUser?.id === author.id;

  return (
    <article className="w-full max-w-3xl">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
          {post.title}
        </h1>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${author.name}`} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{author.name}</p>
              <p className="text-muted-foreground">
                Published on {format(new Date(post.createdAt), 'MMMM d, yyyy')}
              </p>
            </div>
          </div>
        </div>
        {isAuthor && (
          <div className="mt-6 flex gap-2">
            <Button asChild>
              <Link href={`/posts/${post.id}/edit`}><Pencil className="mr-2 h-4 w-4" /> Edit</Link>
            </Button>
            <form action={deletePostAction.bind(null, post.id)}>
              <Button variant="destructive" type="submit"><Trash2 className="mr-2 h-4 w-4" /> Delete</Button>
            </form>
          </div>
        )}
      </header>
      
      <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg shadow-lg">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
          data-ai-hint={post.imageHint}
          priority
        />
      </div>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/90">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
