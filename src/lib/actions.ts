'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createUser, getUserByEmail, createPost, updatePost, deletePost, getPostById } from './data';
import { login, logout, getCurrentUser } from './auth';

export type FormState = {
  message: string;
  errors?: Record<string, string[] | undefined>;
};

const LoginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export async function loginAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = LoginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;
  const user = await getUserByEmail(email);

  // In a real app, you would compare the hashed password.
  // Here we use a simple check for the mock data.
  if (!user || user.passwordHash !== `hashed_${password}_${user.id}`) {
     const mockPasswordForUser1 = 'password_1';
     const mockPasswordForUser2 = 'password_2';
     if (user?.id === '1' && password === mockPasswordForUser1) {
        // allow login
     } else if (user?.id === '2' && password === mockPasswordForUser2) {
        // allow login
     } else {
        return { message: 'Invalid credentials.' };
     }
  }
  
  await login(user.id);
  revalidatePath('/');
  redirect('/dashboard');
}


const RegisterSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

export async function registerAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = RegisterSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password } = validatedFields.data;

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return { message: 'An account with this email already exists.' };
  }

  const newUser = await createUser({
    name,
    email,
    password_hash: `hashed_${password}_${Date.now()}`, // Simulate hashing
  });

  await login(newUser.id);
  revalidatePath('/');
  redirect('/dashboard');
}

export async function logoutAction() {
  await logout();
  revalidatePath('/');
  redirect('/');
}


const PostSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters.'}),
  content: z.string().min(10, { message: 'Content must be at least 10 characters.' }),
});

export async function createPostAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const validatedFields = PostSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, content } = validatedFields.data;

  try {
    const newPost = await createPost({
      userId: user.id,
      title,
      content,
    });
    revalidatePath('/');
    revalidatePath('/dashboard');
    redirect(`/posts/${newPost.id}`);
  } catch (error) {
    return { message: 'Failed to create post.' };
  }
}

export async function updatePostAction(postId: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const post = await getPostById(postId);
  if (post?.userId !== user.id) {
    return { message: 'You are not authorized to edit this post.' };
  }

  const validatedFields = PostSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, content } = validatedFields.data;
  
  try {
    await updatePost(postId, { title, content });
    revalidatePath('/');
    revalidatePath(`/posts/${postId}`);
    revalidatePath('/dashboard');
    redirect(`/posts/${postId}`);
  } catch (error) {
    return { message: 'Failed to update post.' };
  }
}

export async function deletePostAction(postId: string) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const post = await getPostById(postId);
  if (post?.userId !== user.id) {
    throw new Error('Unauthorized');
  }

  await deletePost(postId);
  
  revalidatePath('/');
  revalidatePath('/dashboard');
  redirect('/dashboard');
}
