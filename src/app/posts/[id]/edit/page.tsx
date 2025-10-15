import { notFound, redirect } from 'next/navigation';
import { getPostById } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { updatePostAction } from '@/lib/actions';
import { PostForm } from '@/components/PostForm';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const post = await getPostById(params.id);
  if (!post) {
    notFound();
  }

  if (post.userId !== user.id) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>You are not authorized to edit this post.</AlertDescription>
        </Alert>
      </div>
    );
  }

  const updateActionWithId = updatePostAction.bind(null, post.id);

  return (
    <div className="w-full">
      <PostForm post={post} action={updateActionWithId} />
    </div>
  );
}
