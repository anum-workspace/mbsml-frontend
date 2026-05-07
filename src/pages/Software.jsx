import { useEffect, useState } from 'react';
import { getSoftware } from '../services/softwareService';

const Software = () => {
  const [software, setSoftware] = useState([]);

  useEffect(() => {
    getSoftware().then(setSoftware);
  }, []);

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold mb-6'>Lab Software</h1>
      <div className='grid md:grid-cols-2 gap-6'>
        {software.map((sw) => (
          <div key={sw.id} className='border rounded-lg p-5 dark:border-gray-700'>
            <h3 className='text-xl font-semibold'>{sw.name}</h3>
            <p className='text-gray-500 mb-2'>{sw.version}</p>
            <p className='mb-3'>{sw.description}</p>
            <div className='flex gap-3'>
              {sw.documentationUrl && (
                <a href={sw.documentationUrl} className='text-blue-600' target='_blank'>
                  Docs
                </a>
              )}
              {sw.repositoryUrl && (
                <a href={sw.repositoryUrl} className='text-blue-600' target='_blank'>
                  GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Software;
