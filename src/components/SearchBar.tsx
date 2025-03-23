
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SearchType } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('all');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Parse the search parameters from the URL
    const params = new URLSearchParams(location.search);
    const urlQuery = params.get('q');
    const urlType = params.get('type') as SearchType | null;
    
    if (urlQuery) {
      setQuery(urlQuery);
    }
    
    if (urlType && ['all', 'isbn', 'author', 'title'].includes(urlType)) {
      setSearchType(urlType);
    }
  }, [location.search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?q=${encodeURIComponent(query)}&type=${searchType}`);
    }
  };

  const handleTypeChange = (value: string) => {
    setSearchType(value as SearchType);
    if (query.trim()) {
      navigate(`/?q=${encodeURIComponent(query)}&type=${value}`);
    }
  };

  return (
    <form 
      onSubmit={handleSearch} 
      className={`relative rounded-full transition-all duration-300 ${
        focused ? 'ring-2 ring-primary/20 shadow-lg' : 'shadow'
      }`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center">
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search for books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="border-0 focus-visible:ring-0 rounded-l-full rounded-r-none bg-white dark:bg-gray-900 py-6 pl-6"
          />
          <Button
            type="submit"
            className="rounded-l-none rounded-r-full h-full py-6 px-6"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="sr-only">Search</span>
          </Button>
        </div>
        
        <AnimatePresence>
          {focused && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-1 z-10"
            >
              <Tabs
                value={searchType}
                onValueChange={handleTypeChange}
                className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-lg shadow-lg p-1"
              >
                <TabsList className="w-full grid grid-cols-4">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="isbn">ISBN</TabsTrigger>
                  <TabsTrigger value="author">Author</TabsTrigger>
                  <TabsTrigger value="title">Title</TabsTrigger>
                </TabsList>
              </Tabs>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
};
