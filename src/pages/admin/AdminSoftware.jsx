import { useEffect, useState } from 'react';
import useAdminStore from '../../store/adminStore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Spinner from '../../components/Spinner';

const AdminSoftware = () => {
  const { software, softwareLoading, fetchSoftware, saveSoftware, deleteSoftware } =
    useAdminStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    version: '',
    description: '',
    repositoryUrl: '',
    documentationUrl: '',
    citation: '',
  });

  useEffect(() => {
    fetchSoftware();
  }, [fetchSoftware]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const item = { ...form };
    if (editing) item.id = editing.id;
    await saveSoftware(item);
    setEditing(null);
    setForm({
      name: '',
      version: '',
      description: '',
      repositoryUrl: '',
      documentationUrl: '',
      citation: '',
    });
  };

  const handleEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name,
      version: item.version || '',
      description: item.description || '',
      repositoryUrl: item.repositoryUrl || '',
      documentationUrl: item.documentationUrl || '',
      citation: item.citation || '',
    });
  };

  if (softwareLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage Software</h1>

      <form onSubmit={handleSubmit} className='mb-8 p-4 border rounded'>
        <h2 className='text-xl mb-2'>{editing ? 'Edit' : 'Add'} Software</h2>
        <Input
          label='Name'
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <Input
          label='Version'
          value={form.version}
          onChange={(e) => setForm({ ...form, version: e.target.value })}
        />
        <Input
          label='Description'
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <Input
          label='Repository URL'
          value={form.repositoryUrl}
          onChange={(e) => setForm({ ...form, repositoryUrl: e.target.value })}
        />
        <Input
          label='Documentation URL'
          value={form.documentationUrl}
          onChange={(e) => setForm({ ...form, documentationUrl: e.target.value })}
        />
        <Input
          label='Citation (optional)'
          value={form.citation}
          onChange={(e) => setForm({ ...form, citation: e.target.value })}
        />
        <div className='flex gap-2'>
          <Button type='submit'>{editing ? 'Update' : 'Create'}</Button>
          {editing && (
            <Button
              variant='secondary'
              onClick={() => {
                setEditing(null);
                setForm({
                  name: '',
                  version: '',
                  description: '',
                  repositoryUrl: '',
                  documentationUrl: '',
                  citation: '',
                });
              }}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className='grid gap-4'>
        {software.map((item) => (
          <div key={item.id} className='border p-4 rounded flex justify-between items-start'>
            <div>
              <h3 className='font-bold text-lg'>{item.name}</h3>
              <p className='text-sm text-gray-500'>v{item.version}</p>
              <p className='mt-1'>{item.description}</p>
              {(item.repositoryUrl || item.documentationUrl) && (
                <div className='mt-2 space-x-3'>
                  {item.repositoryUrl && (
                    <a
                      href={item.repositoryUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 text-sm'>
                      Repository
                    </a>
                  )}
                  {item.documentationUrl && (
                    <a
                      href={item.documentationUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 text-sm'>
                      Docs
                    </a>
                  )}
                </div>
              )}
              {item.citation && (
                <p className='text-xs text-gray-400 mt-1'>Citation: {item.citation}</p>
              )}
            </div>
            <div>
              <button onClick={() => handleEdit(item)} className='text-blue-600 mr-3'>
                Edit
              </button>
              <button onClick={() => deleteSoftware(item.id)} className='text-red-600'>
                Delete
              </button>
            </div>
          </div>
        ))}
        {software.length === 0 && <p className='text-gray-500'>No software entries yet.</p>}
      </div>
    </div>
  );
};

export default AdminSoftware;
