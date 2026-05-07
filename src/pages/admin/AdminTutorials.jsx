import { useEffect, useState } from 'react';
import useAdminStore from '../../store/adminStore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Spinner from '../../components/Spinner';

const AdminTutorials = () => {
  const { tutorials, tutorialsLoading, fetchTutorials, saveTutorial, deleteTutorial } =
    useAdminStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    youtubeId: '',
    playlist: '',
    tags: '',
    isActive: true,
  });

  useEffect(() => {
    fetchTutorials();
  }, [fetchTutorials]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tutorial = { ...form, tags: form.tags.split(',').map((t) => t.trim()) };
    if (editing) tutorial.id = editing.id;
    await saveTutorial(tutorial);
    setEditing(null);
    setForm({ title: '', description: '', youtubeId: '', playlist: '', tags: '', isActive: true });
  };

  const handleEdit = (tutorial) => {
    setEditing(tutorial);
    setForm({
      title: tutorial.title,
      description: tutorial.description,
      youtubeId: tutorial.youtubeId,
      playlist: tutorial.playlist || '',
      tags: tutorial.tags.join(', '),
      isActive: tutorial.isActive,
    });
  };

  if (tutorialsLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage Tutorials</h1>
      <form onSubmit={handleSubmit} className='mb-8 p-4 border rounded'>
        <h2 className='text-xl mb-2'>{editing ? 'Edit' : 'Add'} Tutorial</h2>
        <Input
          label='Title'
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <Input
          label='Description'
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <Input
          label='YouTube ID'
          value={form.youtubeId}
          onChange={(e) => setForm({ ...form, youtubeId: e.target.value })}
          required
        />
        <Input
          label='Playlist (optional)'
          value={form.playlist}
          onChange={(e) => setForm({ ...form, playlist: e.target.value })}
        />
        <Input
          label='Tags (comma separated)'
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />
        <div className='mb-3'>
          <label className='block text-sm font-medium mb-1'>Active</label>
          <input
            type='checkbox'
            checked={form.isActive}
            onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
          />
        </div>
        <Button type='submit'>{editing ? 'Update' : 'Create'}</Button>
        {editing && (
          <Button
            variant='secondary'
            onClick={() => {
              setEditing(null);
              setForm({
                title: '',
                description: '',
                youtubeId: '',
                playlist: '',
                tags: '',
                isActive: true,
              });
            }}
            className='ml-2'>
            Cancel
          </Button>
        )}
      </form>
      <div className='grid gap-4'>
        {tutorials.map((t) => (
          <div key={t.id} className='border p-4 rounded flex justify-between items-center'>
            <div>
              <h3 className='font-bold'>{t.title}</h3>
              <p className='text-sm text-gray-500'>{t.youtubeId}</p>
            </div>
            <div>
              <button onClick={() => handleEdit(t)} className='text-blue-600 mr-3'>
                Edit
              </button>
              <button onClick={() => deleteTutorial(t.id)} className='text-red-600'>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTutorials;
