'use client';

import { useFormState } from 'react-dom';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Post } from '@/lib/definitions';
import type { FormState } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import { SubmitButton } from './SubmitButton';

type PostFormProps = {
  post?: Post;
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
};

export function PostForm({ post, action }: PostFormProps) {
  const [state, formAction] = useFormState(action, { message: '' });

  return (
    <form action={formAction} className="w-full max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{post ? 'Edit Post' : 'Create a New Post'}</CardTitle>
          <CardDescription>Share your thoughts with the world.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {state.message && !state.errors && (
             <Alert variant="destructive">
               <AlertCircle className="h-4 w-4" />
               <AlertTitle>Error</AlertTitle>
               <AlertDescription>{state.message}</AlertDescription>
             </Alert>
          )}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="Your post title"
              defaultValue={post?.title}
              required
              aria-describedby="title-error"
            />
            {state.errors?.title && (
              <p id="title-error" className="text-sm font-medium text-destructive">
                {state.errors.title.join(', ')}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Write your heart out..."
              defaultValue={post?.content}
              required
              rows={12}
              aria-describedby="content-error"
            />
            {state.errors?.content && (
              <p id="content-error" className="text-sm font-medium text-destructive">
                {state.errors.content.join(', ')}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <SubmitButton>
            {post ? 'Save Changes' : 'Publish Post'}
          </SubmitButton>
        </CardFooter>
      </Card>
    </form>
  );
}
