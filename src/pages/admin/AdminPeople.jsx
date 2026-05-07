import { useEffect, useState } from 'react';
import useAdminStore from '../../store/adminStore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import ImageUpload from '../../components/ImageUpload';
import Spinner from '../../components/Spinner';

const emptyForm = {
  name: '',
  role: '',
  bio: '',
  email: '',
  avatar: '',
  github: '',
  website: '',
  order: 0,
  isActive: true,
};

const AdminPeople = () => {
  const { people, peopleLoading, fetchPeople, savePerson, deletePerson } = useAdminStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchPeople();
  }, [fetchPeople]);

  const resetForm = () => {
    setEditing(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      order: Number(form.order) || 0,
    };
    if (editing) payload.id = editing.id || editing._id;
    await savePerson(payload);
    resetForm();
  };

  const handleEdit = (person) => {
    setEditing(person);
    setForm({
      name: person.name || '',
      role: person.role || '',
      bio: person.bio || '',
      email: person.email || '',
      avatar: person.avatar || '',
      github: person.github || '',
      website: person.website || '',
      order: person.order || 0,
      isActive: person.isActive !== false,
    });
  };

  if (peopleLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage People</h1>

      <form onSubmit={handleSubmit} className='mb-8 p-4 border rounded space-y-3'>
        <h2 className='text-xl'>{editing ? 'Edit' : 'Add'} Team Member</h2>
        <div className='flex items-center gap-4'>
          {form.avatar && (
            <img src={form.avatar} alt='' className='w-20 h-20 rounded-full object-cover' />
          )}
          <ImageUpload
            folder='people'
            buttonText='Upload Photo'
            onUpload={(url) => setForm((prev) => ({ ...prev, avatar: url }))}
          />
        </div>
        <Input
          label='Name'
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <Input
          label='Role'
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          required
        />
        <div>
          <label className='block text-sm font-medium mb-1'>Bio</label>
          <textarea
            rows={3}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className='w-full border rounded-md p-2 dark:bg-gray-800'
          />
        </div>
        <Input
          label='Email'
          type='email'
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Input
          label='GitHub URL'
          value={form.github}
          onChange={(e) => setForm({ ...form, github: e.target.value })}
        />
        <Input
          label='Website URL'
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
        <Input
          label='Display Order'
          type='number'
          value={form.order}
          onChange={(e) => setForm({ ...form, order: e.target.value })}
        />
        <label className='inline-flex items-center gap-2'>
          <input
            type='checkbox'
            checked={form.isActive}
            onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
          />
          Active
        </label>
        <div className='flex gap-2'>
          <Button type='submit'>{editing ? 'Update' : 'Create'}</Button>
          {editing && (
            <Button type='button' variant='secondary' onClick={resetForm}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className='grid gap-4'>
        {people.map((person) => (
          <div
            key={person.id || person._id}
            className='border p-4 rounded flex justify-between gap-4 items-start'>
            <div className='flex gap-4'>
              <img
                src={person.avatar || 'https://placehold.co/96x96?text=Photo'}
                alt=''
                className='w-16 h-16 rounded-full object-cover'
              />
              <div>
                <h3 className='font-bold'>{person.name}</h3>
                <p className='text-sm text-gray-500'>{person.role}</p>
                <p className='text-sm mt-1'>{person.bio}</p>
                {!person.isActive && <p className='text-xs text-red-600 mt-1'>Hidden</p>}
              </div>
            </div>
            <div className='shrink-0'>
              <button onClick={() => handleEdit(person)} className='text-blue-600 mr-3'>
                Edit
              </button>
              <button
                onClick={() => deletePerson(person.id || person._id)}
                className='text-red-600'>
                Delete
              </button>
            </div>
          </div>
        ))}
        {people.length === 0 && <p className='text-gray-500'>No team members yet.</p>}
      </div>
    </div>
  );
};

export default AdminPeople;
