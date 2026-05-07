import { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Mock send – replace with API call
    setTimeout(() => {
      toast.success('Message sent!');
      setSending(false);
      setForm({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <div className='container mx-auto px-4 py-8 max-w-2xl'>
      <h1 className='text-3xl font-bold mb-6'>Contact Us</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <Input
          label='Name'
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <Input
          label='Email'
          type='email'
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <div>
          <label className='block text-sm font-medium mb-1'>Message</label>
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className='w-full border rounded-md p-2 dark:bg-gray-800'
            required
          />
        </div>
        <Button type='submit' disabled={sending}>
          {sending ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
      <div className='mt-8 pt-8 border-t'>
        <h2 className='text-xl font-semibold mb-2'>Visit us</h2>
        <p>
          Molecular Biophysics and Soft-Matter Lab
          <br />
          Department of Physics, University X<br />
          City, Country
        </p>
      </div>
    </div>
  );
};

export default Contact;
