export const getPeople = async () => {
  return [
    {
      id: 1,
      name: 'Dr. Jane Smith',
      role: 'Principal Investigator',
      bio: 'Biophysicist interested in membrane proteins.',
      email: 'jane@lab.org',
      avatar: '',
    },
    {
      id: 2,
      name: 'John Doe',
      role: 'Postdoc',
      bio: 'Simulations of lipid bilayers.',
      email: 'john@lab.org',
      github: 'https://github.com/johndoe',
    },
    {
      id: 3,
      name: 'Alice Lee',
      role: 'PhD Student',
      bio: 'Peptide-membrane interactions.',
      avatar: '',
    },
  ];
};
