import { cookies } from 'next/headers';
import { getUserById } from './data';
import type { User } from './definitions';

const SESSION_COOKIE_NAME = 'blogosphere_session';

export async function getCurrentUser(): Promise<User | undefined> {
  const cookieStore = cookies();
  const userId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!userId) {
    return undefined;
  }
  return await getUserById(userId);
}

export async function login(userId: string) {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  });
}

export async function logout() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
