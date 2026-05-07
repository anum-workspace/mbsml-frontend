import { useEffect, useState } from 'react';
import useAdminStore from '../../store/adminStore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Spinner from '../../components/Spinner';

const AdminSettings = () => {
  const { settings, settingsLoading, fetchSettings, updateSettings } = useAdminStore();
  const [draft, setDraft] = useState({});
  const form = { ...(settings || {}), ...draft };

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateSettings(form);
    alert('Settings updated');
  };

  if (settingsLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Site Settings</h1>
      <form onSubmit={handleSubmit} className='space-y-4 max-w-lg'>
        <Input
          label='Site Name'
          value={form.siteName || ''}
          onChange={(e) => setDraft((prev) => ({ ...prev, siteName: e.target.value }))}
        />
        <Input
          label='Contact Email'
          value={form.contactEmail || ''}
          onChange={(e) => setDraft((prev) => ({ ...prev, contactEmail: e.target.value }))}
        />
        <Input
          label='Twitter URL'
          value={form.twitter || ''}
          onChange={(e) => setDraft((prev) => ({ ...prev, twitter: e.target.value }))}
        />
        <Input
          label='GitHub URL'
          value={form.github || ''}
          onChange={(e) => setDraft((prev) => ({ ...prev, github: e.target.value }))}
        />
        <Input
          label='Footer Text'
          value={form.footerText || ''}
          onChange={(e) => setDraft((prev) => ({ ...prev, footerText: e.target.value }))}
        />
        <Button type='submit'>Save Settings</Button>
      </form>
    </div>
  );
};

export default AdminSettings;
