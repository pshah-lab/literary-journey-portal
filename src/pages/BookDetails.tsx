
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Book, Review, User } from '@/types';
import { bookService, authService } from '@/services/bookService';
import { Navbar } from '@/components/Navbar';
import { ReviewCard } from '@/components/ReviewCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from "sonner";
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';

const BookDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userReview, setUserReview] = useState<Review | null>(null);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      
      setIsLoading(true);
      
      try {
        // Fetch current user first
        const user = await authService.getCurrentUser();
        setCurrentUser(user);
        
        // Fetch book details
        const allBooks = await bookService.getAllBooks();
        const foundBook = allBooks.find(b => b.id === id);
        
        if (!foundBook) {
          toast.error('Book not found');
          navigate('/');
          return;
        }
        
        setBook(foundBook);
        
        // Fetch book reviews
        const bookReviews = await bookService.getBookReviews(id);
        setReviews(bookReviews);
        
        // Check if user has already reviewed this book
        if (user) {
          const existingReview = bookReviews.find(r => r.userId === user.id);
          setUserReview(existingReview || null);
        }
      } catch (error) {
        console.error('Error fetching book details:', error);
        toast.error('Failed to load book details');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [id, navigate]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      toast.error('Please log in to leave a review');
      navigate('/login');
      return;
    }
    
    if (!id || !newReviewComment.trim()) {
      toast.error('Please enter a review comment');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await bookService.addOrUpdateReview(id, newReviewRating, newReviewComment);
      
      // Refetch reviews
      const updatedReviews = await bookService.getBookReviews(id);
      setReviews(updatedReviews);
      
      // Find user's review in updated reviews
      const updatedUserReview = updatedReviews.find(r => r.userId === currentUser.id);
      setUserReview(updatedUserReview || null);
      
      // Reset form
      setNewReviewComment('');
      setNewReviewRating(5);
      
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 pb-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <Skeleton className="aspect-[2/3] w-full rounded-md" />
            </div>
            <div className="md:col-span-2 space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-1/4" />
              <div className="space-y-2 pt-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 pb-16 text-center">
          <h1 className="text-3xl font-bold">Book not found</h1>
          <p className="mt-4">The book you're looking for doesn't exist or has been removed.</p>
          <Button className="mt-6" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="md:col-span-1">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="overflow-hidden rounded-lg shadow-lg"
              >
                {book.cover ? (
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full object-cover book-cover"
                  />
                ) : (
                  <div className="aspect-[2/3] w-full bg-muted flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-16 w-16 text-muted-foreground/40"
                    >
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  </div>
                )}
              </motion.div>
              
              <motion.div 
                className="mt-6 space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="flex flex-wrap gap-2">
                  {book.categories?.map((category, index) => (
                    <Badge key={index} variant="secondary">
                      {category}
                    </Badge>
                  ))}
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <h3 className="font-medium mb-2">Book Details</h3>
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ISBN:</span>
                      <span>{book.isbn}</span>
                    </div>
                    {book.publisher && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Publisher:</span>
                        <span>{book.publisher}</span>
                      </div>
                    )}
                    {book.year && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Year:</span>
                        <span>{book.year}</span>
                      </div>
                    )}
                    {book.pages && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Pages:</span>
                        <span>{book.pages}</span>
                      </div>
                    )}
                    {book.price && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price:</span>
                        <span>${book.price.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div>
              <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground">by {book.author}</p>
              
              {book.description && (
                <div className="mt-6">
                  <h2 className="text-xl font-semibold mb-2">Description</h2>
                  <p className="text-muted-foreground">{book.description}</p>
                </div>
              )}
            </div>
            
            <Separator className="my-8" />
            
            <div>
              <h2 className="text-xl font-semibold mb-6">Reviews</h2>
              
              {currentUser && !userReview && (
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-4">Write a Review</h3>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div className="flex items-center gap-2">
                      <p className="text-sm">Rating:</p>
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setNewReviewRating(i + 1)}
                            className="focus:outline-none"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill={i < newReviewRating ? "currentColor" : "none"}
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={`h-6 w-6 ${i < newReviewRating ? 'text-yellow-500' : 'text-muted-foreground'}`}
                            >
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <Textarea
                      placeholder="Share your thoughts about this book..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      className="min-h-[120px]"
                      required
                    />
                    
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit Review'}
                    </Button>
                  </form>
                </div>
              )}
              
              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      currentUser={currentUser}
                      onReviewUpdated={async () => {
                        const updatedReviews = await bookService.getBookReviews(book.id);
                        setReviews(updatedReviews);
                        
                        // Update user review state
                        if (currentUser) {
                          const updatedUserReview = updatedReviews.find(r => r.userId === currentUser.id);
                          setUserReview(updatedUserReview || null);
                        }
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No reviews yet. Be the first to share your thoughts!</p>
                  
                  {!currentUser && (
                    <Button className="mt-4" onClick={() => navigate('/login')}>
                      Login to Write a Review
                    </Button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </main>
      
      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2023 Literary Journey. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default BookDetails;
