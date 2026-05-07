import { useEffect, useState } from 'react';
import MarkdownRenderer from './MarkdownRenderer';
import Spinner from './Spinner';
import { getPageContent } from '../services/contentService';

const DynamicPage = ({ pageKey, title }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPageContent(pageKey)
      .then((data) => {
        setContent(data.content);
        setLoading(false);
      })
      .catch(() => {
        setContent('## Content not found');
        setLoading(false);
      });
  }, [pageKey]);

  if (loading) return <Spinner />;

  return (
    <div className='container mx-auto px-4 py-8 max-w-4xl'>
      <h1 className='text-3xl font-bold mb-6'>{title}</h1>
      <MarkdownRenderer content={content} />
    </div>
  );
};

export default DynamicPage;
