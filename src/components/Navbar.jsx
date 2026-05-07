import { useState } from 'react';
import { Link } from 'react-router-dom';
import useUIStore from '../store/uiStore';
import useAuthStore from '../store/authStore';
import SearchBar from './SearchBar';
import { FaMoon, FaSun } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidded] = useState(false);
  const { theme, toggleTheme } = useUIStore();
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Posts', path: '/posts' },
    { name: 'Research', path: '/research' },
    { name: 'People', path: '/people' },
    { name: 'Tutorials', path: '/tutorials' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className='bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50'>
      <div className='container mx-auto'>
        <div className='flex justify-between items-center py-3'>
          {/* Logo */}
          <Link to='/' className='text-xl font-bold text-blue-600 dark:text-blue-400'>
            MBSML Lab
          </Link>

          {/* Desktop Navigation (hidden on mobile) */}
          <div className='hidden md:flex items-center space-x-4'>
            <SearchBar />
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className='hover:text-blue-600 dark:hover:text-blue-400'>
                {link.name}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700'
              aria-label='Toggle dark mode'>
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            {isAuthenticated ? (
              <div className='relative group'>
                <button className='flex items-center gap-2'>
                  <span>{user?.name}</span>
                  <svg
                    className='w-8 h-8 rounded-full'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 9l-7 7-7-7'
                    />
                  </svg>
                </button>
                <div className='absolute right-0 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg hidden group-hover:block'>
                  <Link
                    to='/profile'
                    className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700'>
                    Profile
                  </Link>
                  <Link
                    to='/dashboard'
                    className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700'>
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className='block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700'>
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to='/login'
                className='px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700'>
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'
            aria-label='Toggle menu'>
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              {isOpen ? (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              ) : (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 6h16M4 12h16M4 18h16'
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation (collapsible) */}
        {isOpen && (
          <div className='md:hidden border-t pt-4 pb-3 space-y-3'>
            <div className='px-2'>
              <SearchBar />
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className='block px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'>
                {link.name}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className='block w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'>
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
            {isAuthenticated ? (
              <>
                <Link
                  to='/profile'
                  onClick={() => setIsOpen(false)}
                  className='block px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'>
                  Profile
                </Link>
                <Link
                  to='/dashboard'
                  onClick={() => setIsOpen(false)}
                  className='block px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'>
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className='block w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'>
                  Logout
                </button>
              </>
            ) : (
              <Link
                to='/login'
                onClick={() => setIsOpen(false)}
                className='block px-3 py-2 rounded-md bg-blue-600 text-white text-center'>
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
