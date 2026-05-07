import { useState, useEffect } from 'react';
import useAdminStore from '../../store/adminStore';
import MarkdownEditor from '../../components/MarkdownEditor';
import Button from '../../components/Button';
import Spinner from '../../components/Spinner';

const pages = ['home', 'research', 'about', 'resources'];

const AdminContent = () => {
  const [selectedPage, setSelectedPage] = useState('home');
  const [drafts, setDrafts] = useState({});
  const { staticContent, contentLoading, fetchStaticContent, updateStaticContent } =
    useAdminStore();

  useEffect(() => {
    fetchStaticContent(selectedPage);
  }, [fetchStaticContent, selectedPage]);

  const content = drafts[selectedPage] ?? staticContent[selectedPage] ?? '';

  const handleSave = async () => {
    await updateStaticContent(selectedPage, content);
    alert('Content updated');
  };

  if (contentLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Static Content</h1>
      <div className='mb-4'>
        <label className='block text-sm font-medium mb-1'>Page</label>
        <select
          value={selectedPage}
          onChange={(e) => setSelectedPage(e.target.value)}
          className='border rounded px-3 py-2'>
          {pages.map((p) => (
            <option key={p} value={p}>
              {p.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
      <MarkdownEditor
        key={selectedPage}
        initialContent={content}
        onChange={(value) => setDrafts((prev) => ({ ...prev, [selectedPage]: value }))}
      />
      <div className='mt-4'>
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  );
};

export default AdminContent;
