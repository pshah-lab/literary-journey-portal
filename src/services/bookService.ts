import api from './api';
import { Book, Review, User, AuthResponse, SearchType } from '../types';
import { toast } from "sonner";

// Mock data for demonstration
const mockBooks: Book[] = [
  {
    id: '1',
    isbn: '9780061122415',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    year: 1960,
    publisher: 'J. B. Lippincott & Co.',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg',
    description: 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.',
    categories: ['Fiction', 'Classics', 'Historical'],
    price: 12.99,
    pages: 336,
  },
  {
    id: '2',
    isbn: '9780141187761',
    title: '1984',
    author: 'George Orwell',
    year: 1949,
    publisher: 'Secker & Warburg',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1657781256i/61439040.jpg',
    description: 'Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.',
    categories: ['Fiction', 'Classics', 'Dystopian'],
    price: 10.99,
    pages: 328,
  },
  {
    id: '3',
    isbn: '9780743273565',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    year: 1925,
    publisher: 'Charles Scribner\'s Sons',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1490528560i/4671.jpg',
    description: 'The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.',
    categories: ['Fiction', 'Classics'],
    price: 14.99,
    pages: 180,
  },
  {
    id: '4',
    isbn: '9780062316110',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    year: 2011,
    publisher: 'Harper',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg',
    description: 'A groundbreaking narrative of humanity\'s creation and evolution.',
    categories: ['Non-fiction', 'History', 'Science'],
    price: 16.99,
    pages: 443,
  },
  {
    id: '5',
    isbn: '9780307474278',
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    year: 2003,
    publisher: 'Doubleday',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1579621267i/968.jpg',
    description: 'While in Paris, Harvard symbologist Robert Langdon is awakened by a phone call in the dead of the night.',
    categories: ['Fiction', 'Mystery', 'Thriller'],
    price: 9.99,
    pages: 689,
  },
  {
    id: '6',
    isbn: '9780747532743',
    title: 'Harry Potter and the Philosopher\'s Stone',
    author: 'J.K. Rowling',
    year: 1997,
    publisher: 'Bloomsbury',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1170803558i/72193.jpg',
    description: 'Harry Potter thinks he is an ordinary boy until he is rescued by an owl, taken to Hogwarts School of Witchcraft and Wizardry, learns to play Quidditch and does battle in a deadly duel.',
    categories: ['Fiction', 'Fantasy', 'Young Adult'],
    price: 11.99,
    pages: 223,
  },
];

const mockReviews: Record<string, Review[]> = {
  '1': [
    {
      id: '101',
      bookId: '1',
      userId: 'user1',
      username: 'BookLover',
      rating: 5,
      comment: 'A classic that everyone should read. It beautifully captures the essence of moral growth and social issues.',
      createdAt: '2023-01-15T08:30:00Z',
    },
    {
      id: '102',
      bookId: '1',
      userId: 'user2',
      username: 'LiteraryExplorer',
      rating: 4,
      comment: 'Compelling story with memorable characters. The social commentary is still relevant today.',
      createdAt: '2023-02-10T14:15:00Z',
    },
  ],
  '2': [
    {
      id: '201',
      bookId: '2',
      userId: 'user3',
      username: 'ThoughtfulReader',
      rating: 5,
      comment: 'Frighteningly prescient. This book gets more relevant with each passing year.',
      createdAt: '2023-03-05T19:45:00Z',
    },
  ],
  '3': [
    {
      id: '301',
      bookId: '3',
      userId: 'user1',
      username: 'BookLover',
      rating: 4,
      comment: 'Beautiful prose and a haunting story about the American Dream.',
      createdAt: '2023-01-20T11:20:00Z',
    },
  ],
  '4': [
    {
      id: '401',
      bookId: '4',
      userId: 'user4',
      username: 'KnowledgeSeeker',
      rating: 5,
      comment: 'Mind-blowing perspective on human history. Harari has a gift for making complex ideas accessible.',
      createdAt: '2023-02-25T16:30:00Z',
    },
  ],
};

let currentUser: User | null = null;

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Book service functions
export const bookService = {
  // Task 1: Get all books
  getAllBooks: async (): Promise<Book[]> => {
    try {
      // In a real app, this would be: const response = await api.get('/books');
      await delay(800);
      return mockBooks;
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  },

  // Task 2: Get book by ISBN
  getBookByIsbn: async (isbn: string): Promise<Book | undefined> => {
    try {
      // In a real app: const response = await api.get(`/books/isbn/${isbn}`);
      await delay(600);
      return mockBooks.find(book => book.isbn === isbn);
    } catch (error) {
      console.error(`Error fetching book with ISBN ${isbn}:`, error);
      throw error;
    }
  },

  // Task 3: Get books by author
  getBooksByAuthor: async (author: string): Promise<Book[]> => {
    try {
      // In a real app: const response = await api.get(`/books/author/${author}`);
      await delay(700);
      return mockBooks.filter(book => 
        book.author.toLowerCase().includes(author.toLowerCase())
      );
    } catch (error) {
      console.error(`Error fetching books by author ${author}:`, error);
      throw error;
    }
  },

  // Task 4: Get books by title
  getBooksByTitle: async (title: string): Promise<Book[]> => {
    try {
      // In a real app: const response = await api.get(`/books/title/${title}`);
      await delay(500);
      return mockBooks.filter(book => 
        book.title.toLowerCase().includes(title.toLowerCase())
      );
    } catch (error) {
      console.error(`Error fetching books with title ${title}:`, error);
      throw error;
    }
  },

  // Task 5: Get book reviews
  getBookReviews: async (bookId: string): Promise<Review[]> => {
    try {
      // In a real app: const response = await api.get(`/books/${bookId}/reviews`);
      await delay(600);
      return mockReviews[bookId] || [];
    } catch (error) {
      console.error(`Error fetching reviews for book ${bookId}:`, error);
      throw error;
    }
  },

  // Task 8: Add/modify a book review
  addOrUpdateReview: async (
    bookId: string,
    rating: number,
    comment: string,
    reviewId?: string
  ): Promise<Review> => {
    try {
      if (!currentUser) {
        throw new Error('You must be logged in to add a review');
      }
      
      await delay(700);
      
      const isUpdate = !!reviewId;
      const now = new Date().toISOString();
      
      if (isUpdate) {
        // In a real app: const response = await api.put(`/reviews/${reviewId}`, { rating, comment });
        const bookReviews = mockReviews[bookId] || [];
        const reviewIndex = bookReviews.findIndex(r => r.id === reviewId && r.userId === currentUser?.id);
        
        if (reviewIndex === -1) {
          throw new Error('Review not found or you do not have permission to edit it');
        }
        
        const updatedReview = {
          ...bookReviews[reviewIndex],
          rating,
          comment,
          updatedAt: now
        };
        
        bookReviews[reviewIndex] = updatedReview;
        mockReviews[bookId] = bookReviews;
        
        toast.success('Review updated successfully');
        return updatedReview;
      } else {
        // In a real app: const response = await api.post(`/books/${bookId}/reviews`, { rating, comment });
        const newReview: Review = {
          id: `${Date.now()}`,
          bookId,
          userId: currentUser.id,
          username: currentUser.username,
          rating,
          comment,
          createdAt: now
        };
        
        if (!mockReviews[bookId]) {
          mockReviews[bookId] = [];
        }
        
        mockReviews[bookId].push(newReview);
        toast.success('Review added successfully');
        return newReview;
      }
    } catch (error) {
      console.error('Error adding/updating review:', error);
      throw error;
    }
  },

  // Task 9: Delete a book review
  deleteReview: async (bookId: string, reviewId: string): Promise<void> => {
    try {
      if (!currentUser) {
        throw new Error('You must be logged in to delete a review');
      }
      
      // In a real app: await api.delete(`/reviews/${reviewId}`);
      await delay(500);
      
      const bookReviews = mockReviews[bookId] || [];
      const reviewIndex = bookReviews.findIndex(r => r.id === reviewId && r.userId === currentUser.id);
      
      if (reviewIndex === -1) {
        throw new Error('Review not found or you do not have permission to delete it');
      }
      
      bookReviews.splice(reviewIndex, 1);
      mockReviews[bookId] = bookReviews;
      
      toast.success('Review deleted successfully');
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  },

  // Search books by different criteria (combining Tasks 10-13)
  searchBooks: async (query: string, type: SearchType = 'all'): Promise<Book[]> => {
    try {
      await delay(800);
      
      if (!query.trim()) {
        return mockBooks;
      }
      
      switch (type) {
        case 'isbn':
          return mockBooks.filter(book => book.isbn.includes(query));
        case 'author':
          return mockBooks.filter(book => 
            book.author.toLowerCase().includes(query.toLowerCase())
          );
        case 'title':
          return mockBooks.filter(book => 
            book.title.toLowerCase().includes(query.toLowerCase())
          );
        case 'all':
        default:
          return mockBooks.filter(book => 
            book.title.toLowerCase().includes(query.toLowerCase()) ||
            book.author.toLowerCase().includes(query.toLowerCase()) ||
            book.isbn.includes(query) ||
            book.description?.toLowerCase().includes(query.toLowerCase()) ||
            book.categories?.some(cat => cat.toLowerCase().includes(query.toLowerCase()))
          );
      }
    } catch (error) {
      console.error('Error searching books:', error);
      throw error;
    }
  }
};

// Auth service functions
export const authService = {
  // Task 6: Register a new user
  register: async (username: string, email: string, password: string): Promise<AuthResponse> => {
    try {
      // In a real app: const response = await api.post('/auth/register', { username, email, password });
      await delay(1000);
      
      // Simulate validation
      if (username.length < 3) {
        throw new Error('Username must be at least 3 characters long');
      }
      
      if (!email.includes('@')) {
        throw new Error('Please enter a valid email address');
      }
      
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }
      
      const newUser: User = {
        id: `user${Date.now()}`,
        username,
        email,
        isAuthenticated: true,
        createdAt: new Date().toISOString()
      };
      
      const token = `mock_token_${Date.now()}`;
      localStorage.setItem('bookapp_token', token);
      currentUser = newUser;
      
      toast.success('Registration successful!');
      return { token, user: newUser };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  // Task 7: Login as a registered user
  login: async (email: string, password: string): Promise<AuthResponse> => {
    try {
      // In a real app: const response = await api.post('/auth/login', { email, password });
      await delay(800);
      
      // For demo purposes, always authenticate with valid format
      if (!email.includes('@') || password.length < 1) {
        throw new Error('Invalid credentials');
      }
      
      const mockedUser: User = {
        id: 'user1',
        username: email.split('@')[0],
        email,
        isAuthenticated: true,
        createdAt: new Date().toISOString()
      };
      
      const token = `mock_token_${Date.now()}`;
      localStorage.setItem('bookapp_token', token);
      currentUser = mockedUser;
      
      toast.success('Login successful!');
      return { token, user: mockedUser };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Logout the current user
  logout: async (): Promise<void> => {
    try {
      // In a real app: await api.post('/auth/logout');
      await delay(500);
      
      localStorage.removeItem('bookapp_token');
      currentUser = null;
      
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },

  // Get the current logged-in user
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const token = localStorage.getItem('bookapp_token');
      
      if (!token) {
        return null;
      }
      
      // In a real app: const response = await api.get('/auth/me');
      await delay(300);
      
      // If we already have the current user, return it
      if (currentUser) {
        return currentUser;
      }
      
      // Otherwise, simulate getting the user from the token
      const mockedUser: User = {
        id: 'user1',
        username: 'DemoUser',
        email: 'demo@example.com',
        isAuthenticated: true,
        createdAt: new Date().toISOString()
      };
      
      currentUser = mockedUser;
      return mockedUser;
    } catch (error) {
      console.error('Error fetching current user:', error);
      localStorage.removeItem('bookapp_token');
      return null;
    }
  }
};
