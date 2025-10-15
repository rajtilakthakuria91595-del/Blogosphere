import Link from 'next/link';
import Image from 'next/image';
import type { Post, User } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';

type PostCardProps = {
  post: Post;
  author: User;
};

export function PostCard({ post, author }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={post.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6">
          <CardTitle className="mb-2 font-headline text-2xl leading-tight">
            {post.title}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-base">
            {post.content}
          </CardDescription>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${author.name}`} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{author.name}</p>
              <p className="text-xs text-muted-foreground">
                {format(new Date(post.createdAt), 'MMMM d, yyyy')}
              </p>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
