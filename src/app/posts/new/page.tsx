import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { createPostAction } from '@/lib/actions';
import { PostForm } from '@/components/PostForm';

export default async function NewPostPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  return (
    <div className="w-full">
      <PostForm action={createPostAction} />
    </div>
  );
}
