import type { Post, User } from './definitions';
import { placeholderImages } from './placeholder-images';

// In a real app, this would come from a database.
// For this example, we're using a simple in-memory store.

const users: User[] = [
  {
    id: '1',
    name: 'Alice',
    email: 'alice@example.com',
    passwordHash: 'hashed_password_1', // In a real app, use bcrypt.
  },
  {
    id: '2',
    name: 'Bob',
    email: 'bob@example.com',
    passwordHash: 'hashed_password_2',
  },
];

const posts: Post[] = [
  {
    id: '101',
    userId: '1',
    title: 'The Art of Storytelling',
    content: 'Storytelling is an ancient art form, a way of connecting with others and sharing our experiences. In the digital age, the mediums have changed, but the core principles remain the same. A good story captivates, educates, and inspires. Whether you\'re writing a novel, a blog post, or a tweet, the goal is to create a narrative that resonates with your audience. We\'ll explore techniques to craft compelling narratives, develop memorable characters, and build immersive worlds. From the hero\'s journey to non-linear plots, understanding story structure is key. Join us as we delve into the magic of storytelling.',
    createdAt: '2023-10-26T10:00:00Z',
    imageUrl: placeholderImages[0].imageUrl,
    imageHint: placeholderImages[0].imageHint,
  },
  {
    id: '102',
    userId: '2',
    title: 'A Glimpse into the Future of Tech',
    content: 'Technology evolves at a breakneck pace. What was science fiction a decade ago is now part of our daily lives. From artificial intelligence and machine learning to quantum computing and blockchain, the landscape is constantly shifting. This post explores the emerging technologies that are poised to reshape our world. We will discuss the potential impacts on society, economy, and individuals. The ethical considerations are just as important as the technical advancements. How do we ensure these powerful tools are used for good? Let\'s have a conversation about the future we want to build.',
    createdAt: '2023-10-25T14:30:00Z',
    imageUrl: placeholderImages[3].imageUrl,
    imageHint: placeholderImages[3].imageHint,
  },
  {
    id: '103',
    userId: '1',
    title: 'Mastering the Morning Routine',
    content: 'How you start your day can set the tone for everything that follows. A well-structured morning routine can boost productivity, reduce stress, and improve overall well-being. There is no one-size-fits-all solution; the perfect routine is personal. Some swear by early morning exercise, others by meditation or journaling. The key is to find what works for you and stick with it. This post shares a variety of ideas to help you craft your own ideal morning, from the "Miracle Morning" framework to simple habits like hydrating as soon as you wake up. Take control of your mornings, and you might just take control of your life.',
    createdAt: '2023-10-24T09:00:00Z',
    imageUrl: placeholderImages[4].imageUrl,
    imageHint: placeholderImages[4].imageHint,
  },
];

// Simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getPosts(): Promise<Post[]> {
  await delay(100);
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPostById(id: string): Promise<Post | undefined> {
  await delay(50);
  return posts.find(post => post.id === id);
}

export async function getPostsByUserId(userId: string): Promise<Post[]> {
  await delay(100);
  return posts.filter(post => post.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getUserById(id: string): Promise<User | undefined> {
  await delay(50);
  return users.find(user => user.id === id);
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  await delay(50);
  return users.find(user => user.email === email);
}

export async function createUser(data: Omit<User, 'id' | 'passwordHash'> & { password_hash: string }): Promise<User> {
  await delay(100);
  const newUser: User = {
    id: String(Date.now()),
    name: data.name,
    email: data.email,
    passwordHash: data.password_hash,
  };
  users.push(newUser);
  return newUser;
}

export async function createPost(data: Omit<Post, 'id' | 'createdAt' | 'imageUrl' | 'imageHint'>): Promise<Post> {
  await delay(100);
  const randomImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)];
  const newPost: Post = {
    ...data,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    imageUrl: randomImage.imageUrl,
    imageHint: randomImage.imageHint,
  };
  posts.unshift(newPost); // Add to the beginning to keep it sorted by newest
  return newPost;
}

export async function updatePost(id: string, data: Partial<Omit<Post, 'id' | 'userId' | 'createdAt'>>): Promise<Post | undefined> {
  await delay(100);
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) return undefined;
  
  posts[postIndex] = { ...posts[postIndex], ...data };
  return posts[postIndex];
}

export async function deletePost(id: string): Promise<boolean> {
  await delay(100);
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) return false;
  
  posts.splice(postIndex, 1);
  return true;
}
