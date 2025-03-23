
export interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  year?: number;
  publisher?: string;
  cover?: string;
  description?: string;
  categories?: string[];
  price?: number;
  pages?: number;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  isAuthenticated: boolean;
  createdAt: string;
}

export type SearchType = 'all' | 'isbn' | 'author' | 'title';

export interface AuthResponse {
  token: string;
  user: User;
}
