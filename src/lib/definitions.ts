export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

export type Post = {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
  imageUrl: string;
  imageHint: string;
};
