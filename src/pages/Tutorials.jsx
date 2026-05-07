import { useCallback, useEffect, useMemo, useState } from 'react';
import TutorialCard from '../components/TutorialCard';
import VideoModal from '../components/VideoModal';
import Spinner from '../components/Spinner';
import { getTutorials } from '../services/tutorialService';

const Tutorials = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState('');
  const [playlists, setPlaylists] = useState([]);
  const [selectedTutorial, setSelectedTutorial] = useState(null);

  const loadTutorials = useCallback(async () => {
    setLoading(true);
    const data = await getTutorials();
    setTutorials(data);
    const uniquePlaylists = [...new Set(data.map((t) => t.playlist).filter(Boolean))];
    setPlaylists(uniquePlaylists);
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadTutorials();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadTutorials]);

  const filtered = useMemo(() => {
    let result = tutorials;
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter(
        (t) => t.title.toLowerCase().includes(lower) || t.description.toLowerCase().includes(lower),
      );
    }
    if (selectedPlaylist) {
      result = result.filter((t) => t.playlist === selectedPlaylist);
    }
    return result;
  }, [search, selectedPlaylist, tutorials]);

  const handleVideoClick = (tutorial) => {
    setSelectedTutorial(tutorial);
  };

  if (loading) return <Spinner />;

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold mb-6'>Video Tutorials</h1>

      {/* Search and filter */}
      <div className='flex flex-wrap gap-4 mb-8'>
        <input
          type='text'
          placeholder='Search tutorials...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='border rounded px-3 py-2 w-64 dark:bg-gray-800'
        />
        {playlists.length > 0 && (
          <select
            value={selectedPlaylist}
            onChange={(e) => setSelectedPlaylist(e.target.value)}
            className='border rounded px-3 py-2 dark:bg-gray-800'>
            <option value=''>All playlists</option>
            {playlists.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        )}
        {(search || selectedPlaylist) && (
          <button
            onClick={() => {
              setSearch('');
              setSelectedPlaylist('');
            }}
            className='text-red-500 hover:underline'>
            Clear filters
          </button>
        )}
      </div>

      {/* Tutorial grid */}
      {filtered.length === 0 ? (
        <p className='text-center text-gray-500'>No tutorials found.</p>
      ) : (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {filtered.map((tutorial) => (
            <TutorialCard key={tutorial.id} tutorial={tutorial} onClick={handleVideoClick} />
          ))}
        </div>
      )}

      {/* Video modal */}
      {selectedTutorial && (
        <VideoModal tutorial={selectedTutorial} onClose={() => setSelectedTutorial(null)} />
      )}
    </div>
  );
};

export default Tutorials;
