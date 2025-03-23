
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Book, SearchType } from '@/types';
import { bookService } from '@/services/bookService';
import { BookCard } from '@/components/BookCard';
import { Navbar } from '@/components/Navbar';
import { SearchBar } from '@/components/SearchBar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

const Index = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fetchBooks = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams(location.search);
        const query = params.get('q');
        const type = params.get('type') as SearchType | null;
        
        let results: Book[];
        
        if (query) {
          results = await bookService.searchBooks(query, type || 'all');
          setSearchPerformed(true);
        } else {
          results = await bookService.getAllBooks();
          setSearchPerformed(false);
        }
        
        setBooks(results);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchBooks();
  }, [location.search]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <section className="py-10 md:py-16">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                Discover Your Next Literary Journey
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
                Browse our extensive collection of books, read reviews, and share your thoughts with fellow readers.
              </p>
            </motion.div>
            
            <motion.div 
              className="w-full max-w-xl mx-auto mb-8 md:hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <SearchBar />
            </motion.div>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[2/3] w-full rounded-md" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <>
              {searchPerformed && (
                <div className="mb-6">
                  <h2 className="text-xl font-medium mb-2">
                    {books.length === 0
                      ? 'No results found'
                      : `Found ${books.length} ${books.length === 1 ? 'book' : 'books'}`}
                  </h2>
                </div>
              )}
              
              {!searchPerformed && books.length > 0 && (
                <motion.h2 
                  className="text-2xl font-semibold mb-6 tracking-tight"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  Featured Books
                </motion.h2>
              )}
              
              <motion.div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {books.map((book, index) => (
                  <BookCard key={book.id} book={book} index={index} />
                ))}
              </motion.div>
              
              {books.length === 0 && !isLoading && (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium mb-4">No books found</h3>
                  <Button onClick={() => window.location.href = '/'}>
                    View All Books
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
      
      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2023 Literary Journey. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
