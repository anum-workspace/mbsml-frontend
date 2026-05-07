import { useEffect, useState } from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import PostCard from '../components/PostCard';
import TutorialCard from '../components/TutorialCard';
import { getPageContent } from '../services/contentService';
import { getFeaturedPosts } from '../services/postService';
import { getFeaturedTutorials } from '../services/tutorialService';

const Home = () => {
  const [intro, setIntro] = useState('');
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [featuredTutorials, setFeaturedTutorials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getPageContent('home'), getFeaturedPosts(), getFeaturedTutorials()]).then(
      ([content, posts, tutorials]) => {
        setIntro(content.content);
        setFeaturedPosts(posts);
        setFeaturedTutorials(tutorials);
        setLoading(false);
      },
    );
  }, []);

  if (loading) return <div className='text-center py-10'>Loading...</div>;

  return (
    <div>
      {/* Hero Section */}
      <section className='bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 py-20'>
        <div className='container mx-auto px-4 text-center'>
          <h1 className='text-5xl font-bold text-gray-900 dark:text-white mb-4'>
            Molecular Biophysics & Soft-Matter Lab
          </h1>
          <p className='text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto'>
            Exploring the physics of life at the molecular scale.
          </p>
        </div>
      </section>

      {/* Intro from CMS */}
      <div className='container mx-auto px-4 py-12 max-w-3xl'>
        <MarkdownRenderer content={intro} />
      </div>

      {/* Featured Posts */}
      <section className='container mx-auto px-4 py-12'>
        <h2 className='text-2xl font-bold mb-6'>Latest from the Lab</h2>
        <div className='grid md:grid-cols-3 gap-6'>
          {featuredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Featured Tutorials */}
      <section className='container mx-auto px-4 py-12 bg-gray-50 dark:bg-gray-800'>
        <h2 className='text-2xl font-bold mb-6'>Featured Tutorials</h2>
        <div className='grid md:grid-cols-3 gap-6'>
          {featuredTutorials.map((tutorial) => (
            <TutorialCard key={tutorial.id} tutorial={tutorial} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
