'use client';

import { useFormState } from 'react-dom';
import Link from 'next/link';
import { registerAction } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { SubmitButton } from '@/components/SubmitButton';

export default function RegisterPage() {
  const [state, formAction] = useFormState(registerAction, { message: '' });

  return (
    <div className="flex min-h-[calc(100vh-10rem)] w-full items-center justify-center">
      <form action={formAction} className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create an Account</CardTitle>
            <CardDescription>Join our community of writers and thinkers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {state.message && !state.errors && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Registration Failed</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your Name" required />
              {state.errors?.name && (
                <p className="text-sm font-medium text-destructive">{state.errors.name.join(', ')}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
              {state.errors?.email && (
                <p className="text-sm font-medium text-destructive">{state.errors.email.join(', ')}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required minLength={6} />
              {state.errors?.password && (
                <p className="text-sm font-medium text-destructive">{state.errors.password.join(', ')}</p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <SubmitButton className="w-full">Create Account</SubmitButton>
            <p className="text-sm text-center text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
                Login
              </Link>
            </p>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
