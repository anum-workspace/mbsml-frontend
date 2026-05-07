import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { searchAll } from '../services/searchService';
import { useDebounce } from '../hooks/useDebounce';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ posts: [], tutorials: [] });
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      return;
    }
    let active = true;
    const fetchResults = async () => {
      setLoading(true);
      try {
        const data = await searchAll(debouncedQuery);
        if (active) {
          setResults(data);
          setShowDropdown(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchResults();

    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !inputRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputFocus = () => {
    if (query.length >= 2) setShowDropdown(true);
  };

  const handleResultClick = () => {
    setShowDropdown(false);
    setQuery('');
  };

  return (
    <div className='relative'>
      <input
        ref={inputRef}
        type='text'
        placeholder='Search posts, tutorials...'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={handleInputFocus}
        className='w-48 px-3 py-1 border rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600'
      />
      {showDropdown && query.length >= 2 && (
        <div
          ref={dropdownRef}
          className='absolute right-0 mt-2 w-96 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto'>
          {loading ? (
            <div className='p-4 text-center text-gray-500'>Searching...</div>
          ) : (
            <>
              {/* Posts results */}
              {debouncedQuery.length >= 2 && results.posts.length > 0 && (
                <div className='p-2'>
                  <div className='text-xs font-semibold text-gray-500 px-2 py-1'>Posts</div>
                  {results.posts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/posts/${post.slug}`}
                      onClick={handleResultClick}
                      className='block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded'>
                      <div className='font-medium'>{post.title}</div>
                      <div className='text-xs text-gray-500'>{post.excerpt?.substring(0, 60)}</div>
                    </Link>
                  ))}
                </div>
              )}
              {/* Tutorials results */}
              {debouncedQuery.length >= 2 && results.tutorials.length > 0 && (
                <div className='p-2 border-t'>
                  <div className='text-xs font-semibold text-gray-500 px-2 py-1'>Tutorials</div>
                  {results.tutorials.map((tutorial) => (
                    <Link
                      key={tutorial.id}
                      to={`/tutorials`}
                      onClick={() => {
                        handleResultClick(); /* optional: set selected tutorial */
                      }}
                      className='block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded'>
                      <div className='font-medium'>{tutorial.title}</div>
                      <div className='text-xs text-gray-500'>
                        {tutorial.description?.substring(0, 60)}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
              {debouncedQuery.length >= 2 && results.posts.length === 0 && results.tutorials.length === 0 && (
                <div className='p-4 text-center text-gray-500'>No results found</div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
