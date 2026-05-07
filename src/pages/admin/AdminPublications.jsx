import { useEffect, useState } from 'react';
import useAdminStore from '../../store/adminStore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Spinner from '../../components/Spinner';

const AdminPublications = () => {
  const { publications, pubsLoading, fetchPublications, savePublication, deletePublication } =
    useAdminStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    authors: '',
    journal: '',
    year: new Date().getFullYear(),
    doi: '',
    abstract: '',
    pdfUrl: '',
  });

  useEffect(() => {
    fetchPublications();
  }, [fetchPublications]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const pub = {
      ...form,
      authors: form.authors.split(',').map((a) => a.trim()),
      year: parseInt(form.year, 10),
    };
    if (editing) pub.id = editing.id;
    await savePublication(pub);
    setEditing(null);
    setForm({
      title: '',
      authors: '',
      journal: '',
      year: new Date().getFullYear(),
      doi: '',
      abstract: '',
      pdfUrl: '',
    });
  };

  const handleEdit = (pub) => {
    setEditing(pub);
    setForm({
      title: pub.title,
      authors: pub.authors.join(', '),
      journal: pub.journal,
      year: pub.year,
      doi: pub.doi || '',
      abstract: pub.abstract || '',
      pdfUrl: pub.pdfUrl || '',
    });
  };

  if (pubsLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage Publications</h1>

      <form onSubmit={handleSubmit} className='mb-8 p-4 border rounded'>
        <h2 className='text-xl mb-2'>{editing ? 'Edit' : 'Add'} Publication</h2>
        <Input
          label='Title'
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <Input
          label='Authors (comma separated)'
          value={form.authors}
          onChange={(e) => setForm({ ...form, authors: e.target.value })}
          required
        />
        <Input
          label='Journal'
          value={form.journal}
          onChange={(e) => setForm({ ...form, journal: e.target.value })}
          required
        />
        <Input
          label='Year'
          type='number'
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          required
        />
        <Input
          label='DOI (optional)'
          value={form.doi}
          onChange={(e) => setForm({ ...form, doi: e.target.value })}
        />
        <div>
          <label className='block text-sm font-medium mb-1'>Abstract</label>
          <textarea
            rows={4}
            value={form.abstract}
            onChange={(e) => setForm({ ...form, abstract: e.target.value })}
            className='w-full border rounded-md p-2'
          />
        </div>
        <Input
          label='PDF URL (optional)'
          value={form.pdfUrl}
          onChange={(e) => setForm({ ...form, pdfUrl: e.target.value })}
        />
        <div className='flex gap-2'>
          <Button type='submit'>{editing ? 'Update' : 'Create'}</Button>
          {editing && (
            <Button
              variant='secondary'
              onClick={() => {
                setEditing(null);
                setForm({
                  title: '',
                  authors: '',
                  journal: '',
                  year: new Date().getFullYear(),
                  doi: '',
                  abstract: '',
                  pdfUrl: '',
                });
              }}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className='space-y-4'>
        {publications.map((pub) => (
          <div key={pub.id} className='border p-4 rounded'>
            <div className='flex justify-between items-start'>
              <div>
                <h3 className='font-bold text-lg'>{pub.title}</h3>
                <p className='text-sm text-gray-600'>{pub.authors.join(', ')}</p>
                <p className='text-sm text-gray-500'>
                  {pub.journal}, {pub.year}
                </p>
                {pub.doi && <p className='text-xs text-blue-600'>DOI: {pub.doi}</p>}
              </div>
              <div>
                <button onClick={() => handleEdit(pub)} className='text-blue-600 mr-3'>
                  Edit
                </button>
                <button onClick={() => deletePublication(pub.id)} className='text-red-600'>
                  Delete
                </button>
              </div>
            </div>
            {pub.abstract && (
              <details className='mt-2'>
                <summary className='text-sm cursor-pointer text-gray-500'>Abstract</summary>
                <p className='mt-1 text-sm'>{pub.abstract}</p>
              </details>
            )}
            {pub.pdfUrl && (
              <a
                href={pub.pdfUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-blue-600 text-sm mt-2 inline-block'>
                Download PDF →
              </a>
            )}
          </div>
        ))}
        {publications.length === 0 && <p className='text-gray-500'>No publications yet.</p>}
      </div>
    </div>
  );
};

export default AdminPublications;
