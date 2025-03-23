
import { Link } from 'react-router-dom';
import { Book } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface BookCardProps {
  book: Book;
  index?: number;
}

export const BookCard = ({ book, index = 0 }: BookCardProps) => {
  const { id, title, author, cover, isbn } = book;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <Link to={`/book/${id}`}>
        <Card className="h-full overflow-hidden border border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg group">
          <div className="aspect-[2/3] w-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {cover ? (
              <img
                src={cover}
                alt={title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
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
            
            <div className="absolute top-2 right-2 z-20">
              <Badge variant="secondary" className="text-xs bg-background/70 backdrop-blur-sm">
                ISBN: {isbn.slice(-4)}
              </Badge>
            </div>
          </div>
          
          <CardContent className="p-4">
            <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {author}
            </p>
          </CardContent>
          
          <CardFooter className="p-4 pt-0 flex justify-end">
            <div className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              View details →
            </div>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
};
