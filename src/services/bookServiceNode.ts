import axios from 'axios';
import { Book } from '../types';

// Base URL (same mock URL as in the frontend service)
const BASE_URL = 'https://api.bookreviews.example';

/**
 * Task 10: Get all books using async callback function
 * @param callback - Callback function to handle the response
 */
export const getAllBooks = async (callback: (error: Error | null, books: Book[] | null) => void): Promise<void> => {
  try {
    // In a real scenario, we would make an API call like this:
    // const response = await axios.get(`${BASE_URL}/books`);
    
    // For the mock implementation, we'll use the same mock data as in bookService.ts
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock response with the same data structure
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
    
    // Call the callback with the data
    callback(null, mockBooks);
  } catch (error) {
    // Handle any errors and pass to callback
    callback(error instanceof Error ? error : new Error('Unknown error occurred'), null);
  }
};

/**
 * Task 11: Search by ISBN using Promises
 * @param isbn - The ISBN to search for
 * @returns Promise resolving to the found book or undefined
 */
export const getBookByIsbn = (isbn: string): Promise<Book | undefined> => {
  return new Promise((resolve, reject) => {
    // In a real scenario: axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    setTimeout(() => {
      try {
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
        
        const book = mockBooks.find(book => book.isbn === isbn);
        resolve(book);
      } catch (error) {
        reject(error);
      }
    }, 600);
  });
};

/**
 * Task 12: Search by Author
 * @param author - The author name to search for
 * @returns Promise resolving to an array of books by the author
 */
export const getBooksByAuthor = async (author: string): Promise<Book[]> => {
  try {
    // In a real scenario: const response = await axios.get(`${BASE_URL}/books/author/${author}`);
    await new Promise(resolve => setTimeout(resolve, 700));
    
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
    
    return mockBooks.filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  } catch (error) {
    console.error(`Error fetching books by author ${author}:`, error);
    throw error;
  }
};

/**
 * Task 13: Search by Title
 * @param title - The title to search for
 * @returns Promise resolving to an array of books matching the title
 */
export const getBooksByTitle = async (title: string): Promise<Book[]> => {
  try {
    // In a real scenario: const response = await axios.get(`${BASE_URL}/books/title/${title}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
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
    
    return mockBooks.filter(book => 
      book.title.toLowerCase().includes(title.toLowerCase())
    );
  } catch (error) {
    console.error(`Error fetching books with title ${title}:`, error);
    throw error;
  }
};

// Example of how to use these functions in a Node.js environment
// Note: This would typically be in a separate file that imports these functions

// Example for Task 10 (Async callback)
/* 
getAllBooks((error, books) => {
  if (error) {
    console.error('Error getting all books:', error);
    return;
  }
  console.log('All books:', books);
});
*/

// Example for Task 11 (Promises)
/*
getBookByIsbn('9780061122415')
  .then(book => console.log('Book by ISBN:', book))
  .catch(error => console.error('Error getting book by ISBN:', error));
*/

// Example for Task 12 (Async/Await)
/*
async function findBooksByAuthor() {
  try {
    const books = await getBooksByAuthor('Harper Lee');
    console.log('Books by author:', books);
  } catch (error) {
    console.error('Error finding books by author:', error);
  }
}
findBooksByAuthor();
*/

// Example for Task 13 (Async/Await)
/*
async function findBooksByTitle() {
  try {
    const books = await getBooksByTitle('1984');
    console.log('Books by title:', books);
  } catch (error) {
    console.error('Error finding books by title:', error);
  }
}
findBooksByTitle();
*/
