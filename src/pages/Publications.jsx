import { useState, useEffect } from 'react';
import { getPublications } from '../services/publicationService';

const Publications = () => {
  const [publications, setPublications] = useState([]);
  const [year, setYear] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getPublications().then(setPublications);
  }, []);

  const years = ['all', ...new Set(publications.map((p) => p.year))];
  const filtered = publications.filter((p) => {
    const matchYear = year === 'all' || p.year === parseInt(year);
    const matchSearch =
      search === '' ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.authors.some((a) => a.toLowerCase().includes(search.toLowerCase()));
    return matchYear && matchSearch;
  });

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold mb-6'>Publications</h1>
      <div className='flex flex-wrap gap-4 mb-6'>
        <input
          type='text'
          placeholder='Search by title or author...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='border rounded px-3 py-2 w-64 dark:bg-gray-800 dark:border-gray-600'
        />
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className='border rounded px-3 py-2 dark:bg-gray-800'>
          {years.map((y) => (
            <option key={y} value={y}>
              {y === 'all' ? 'All years' : y}
            </option>
          ))}
        </select>
      </div>
      <div className='space-y-4'>
        {filtered.map((pub) => (
          <div key={pub.id} className='border-b pb-4'>
            <h3 className='text-lg font-semibold'>{pub.title}</h3>
            <p className='text-gray-600 dark:text-gray-400'>{pub.authors.join(', ')}</p>
            <p className='text-sm text-gray-500'>
              {pub.journal}, {pub.year} {pub.doi && `| DOI: ${pub.doi}`}
            </p>
            {pub.abstract && (
              <details className='mt-2'>
                <summary>Abstract</summary>
                <p className='mt-1 text-sm'>{pub.abstract}</p>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Publications;
