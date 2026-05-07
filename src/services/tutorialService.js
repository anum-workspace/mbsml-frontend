import api from './api';

const USE_MOCK = false;

const mockTutorials = [
  {
    id: '1',
    title: 'Getting Started with GROMACS',
    description: 'Learn the basics of GROMACS for molecular dynamics simulations.',
    youtubeId: 'dQw4w9WgXcQ',
    playlist: 'MD Basics',
    tags: ['gromacs', 'tutorial'],
    isActive: true,
  },
  {
    id: '2',
    title: 'Membrane Protein Simulation Setup',
    description: 'How to set up membrane protein simulations using CHARMM-GUI.',
    youtubeId: 'abc123',
    playlist: 'Advanced MD',
    tags: ['membrane', 'charmm-gui'],
    isActive: true,
  },
  {
    id: '3',
    title: 'Analyzing MD Trajectories with MDAnalysis',
    description: 'Extract meaningful data from your simulations.',
    youtubeId: 'xyz789',
    playlist: 'Analysis',
    tags: ['python', 'analysis'],
    isActive: true,
  },
];

const delay = () => new Promise((resolve) => setTimeout(resolve, 200));

export const getTutorials = async (filters = {}) => {
  if (USE_MOCK) {
    await delay();
    let filtered = mockTutorials.filter((t) => t.isActive);
    if (filters.search) {
      const lower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (t) => t.title.toLowerCase().includes(lower) || t.description.toLowerCase().includes(lower),
      );
    }
    if (filters.tag) filtered = filtered.filter((t) => t.tags.includes(filters.tag));
    if (filters.playlist) filtered = filtered.filter((t) => t.playlist === filters.playlist);
    return filtered;
  } else {
    const response = await api.get('/tutorials', { params: filters });
    return response.data;
  }
};

export const getFeaturedTutorials = async (limit = 3) => {
  if (USE_MOCK) {
    await delay();
    return mockTutorials.filter((t) => t.isActive).slice(0, limit);
  } else {
    const response = await api.get('/tutorials/featured', { params: { limit } });
    return response.data;
  }
};

export const getTutorialById = async (id) => {
  if (USE_MOCK) {
    await delay();
    return mockTutorials.find((t) => t.id === id) || null;
  } else {
    const response = await api.get(`/tutorials/${id}`);
    return response.data;
  }
};
