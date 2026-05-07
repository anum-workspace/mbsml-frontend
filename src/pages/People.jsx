import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { getPeople } from '../services/peopleService';

const People = () => {
  const [people, setPeople] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    getPeople().then(setPeople);
  }, []);

  const roles = ['all', ...new Set(people.map((p) => p.role))];
  const filtered = filter === 'all' ? people : people.filter((p) => p.role === filter);

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold mb-6'>Our Team</h1>
      <div className='flex gap-2 mb-8 flex-wrap'>
        {roles.map((role) => (
          <button
            key={role}
            onClick={() => setFilter(role)}
            className={`px-3 py-1 rounded-full text-sm ${filter === role ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        ))}
      </div>
      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filtered.map((person) => (
          <Card key={person.id} className='p-5'>
            <img
              src={person.avatar || 'https://via.placeholder.com/150'}
              alt={person.name}
              className='w-32 h-32 rounded-full mx-auto mb-4 object-cover'
            />
            <h3 className='text-xl font-semibold text-center'>{person.name}</h3>
            <p className='text-center text-gray-500 mb-2'>{person.role}</p>
            <p className='text-center text-sm'>{person.bio}</p>
            <div className='flex justify-center gap-3 mt-3'>
              {person.email && (
                <a href={`mailto:${person.email}`} className='text-blue-600'>
                  ✉️
                </a>
              )}
              {person.github && (
                <a href={person.github} target='_blank' rel='noopener noreferrer'>
                  🐙
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default People;
