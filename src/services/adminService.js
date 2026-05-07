import api from './api';

const USE_MOCK = false;

// Mock data
let mockUsers = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@mbsml.org',
    role: 'admin',
    isVerified: true,
    avatar: '',
  },
  {
    id: '2',
    name: 'Test User',
    email: 'user@example.com',
    role: 'user',
    isVerified: true,
    avatar: '',
  },
  {
    id: '3',
    name: 'Moderator',
    email: 'mod@mbsml.org',
    role: 'moderator',
    isVerified: true,
    avatar: '',
  },
];

let mockAllPosts = [
  {
    id: '1',
    title: 'Welcome Post',
    slug: 'welcome',
    status: 'published',
    author: { name: 'Admin User' },
    publishedAt: '2025-01-01',
    likesCount: 5,
    commentsCount: 2,
  },
  {
    id: '2',
    title: 'Draft Post',
    slug: 'draft',
    status: 'draft',
    author: { name: 'Test User' },
    publishedAt: null,
    likesCount: 0,
    commentsCount: 0,
  },
];

let mockAllComments = [
  {
    id: 'c1',
    content: 'Great post',
    author: { name: 'User1' },
    post: { title: 'Welcome Post' },
    createdAt: '2025-01-02',
    isApproved: true,
  },
  {
    id: 'c2',
    content: 'Spam',
    author: { name: 'Spammer' },
    post: { title: 'Welcome Post' },
    createdAt: '2025-01-03',
    isApproved: false,
  },
];

let mockStaticContent = {
  home: '# Home\nWelcome to MBSML Lab',
  research: '# Research\nOur research areas',
  about: '# About\nLab history',
  resources: '# Resources\nProtocols and software',
};

let mockTutorials = [
  {
    id: 't1',
    title: 'GROMACS Tutorial',
    description: 'Learn GROMACS',
    youtubeId: 'abc123',
    playlist: 'Basics',
    tags: ['gromacs'],
    isActive: true,
  },
];

let mockSoftware = [
  {
    id: 's1',
    name: 'MBSML Tools',
    version: '1.0',
    description: 'Python toolkit',
    repositoryUrl: 'https://github.com',
    documentationUrl: 'https://docs',
    citation: '',
  },
];

let mockPublications = [
  {
    id: 'p1',
    title: 'Paper 1',
    authors: ['Smith'],
    journal: 'Biophys J',
    year: 2025,
    doi: '10.1016/...',
    abstract: 'Abstract text',
    pdfUrl: '',
  },
];

let mockPeople = [
  {
    id: 'person1',
    name: 'Dr. Jane Smith',
    role: 'Principal Investigator',
    bio: 'Biophysicist interested in membrane proteins.',
    email: 'jane@lab.org',
    avatar: '',
    github: '',
    website: '',
    order: 1,
    isActive: true,
  },
];

let mockSettings = {
  siteName: 'MBSML Lab',
  contactEmail: 'admin@mbsml.org',
  twitter: 'https://twitter.com/lab',
  github: 'https://github.com/mbsml',
  footerText: '© MBSML Lab',
};

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

export const getUsers = async () => {
  if (USE_MOCK) {
    await delay();
    return mockUsers;
  } else {
    const res = await api.get('/admin/users');
    return res.data;
  }
};

export const updateUserRole = async (userId, role) => {
  if (USE_MOCK) {
    await delay();
    mockUsers = mockUsers.map((u) => (u.id === userId ? { ...u, role } : u));
  } else {
    await api.put(`/admin/users/${userId}`, { role });
  }
};

export const deleteUser = async (userId) => {
  if (USE_MOCK) {
    await delay();
    mockUsers = mockUsers.filter((u) => u.id !== userId);
  } else {
    await api.delete(`/admin/users/${userId}`);
  }
};

export const getAllPosts = async () => {
  if (USE_MOCK) {
    await delay();
    return mockAllPosts;
  } else {
    const res = await api.get('/admin/posts');
    return res.data;
  }
};

export const updatePostStatus = async (postId, status) => {
  if (USE_MOCK) {
    await delay();
    mockAllPosts = mockAllPosts.map((p) => (p.id === postId ? { ...p, status } : p));
  } else {
    await api.put(`/admin/posts/${postId}`, { status });
  }
};

export const deletePostAdmin = async (postId) => {
  if (USE_MOCK) {
    await delay();
    mockAllPosts = mockAllPosts.filter((p) => p.id !== postId);
  } else {
    await api.delete(`/admin/posts/${postId}`);
  }
};

export const getAllComments = async () => {
  if (USE_MOCK) {
    await delay();
    return mockAllComments;
  } else {
    const res = await api.get('/admin/comments');
    return res.data;
  }
};

export const deleteCommentAdmin = async (commentId) => {
  if (USE_MOCK) {
    await delay();
    mockAllComments = mockAllComments.filter((c) => c.id !== commentId);
  } else {
    await api.delete(`/admin/comments/${commentId}`);
  }
};

export const getStaticContent = async (pageKey) => {
  if (USE_MOCK) {
    await delay();
    return mockStaticContent[pageKey] || '';
  } else {
    const res = await api.get(`/admin/content/${pageKey}`);
    return res.data.content || '';
  }
};

export const updateStaticContent = async (pageKey, content) => {
  if (USE_MOCK) {
    await delay();
    mockStaticContent[pageKey] = content;
  } else {
    await api.put(`/admin/content/${pageKey}`, { content });
  }
};

export const getTutorialsAdmin = async () => {
  if (USE_MOCK) {
    await delay();
    return mockTutorials;
  } else {
    const res = await api.get('/admin/tutorials');
    return res.data;
  }
};

export const saveTutorial = async (tutorial) => {
  if (USE_MOCK) {
    await delay();
    if (tutorial.id) {
      mockTutorials = mockTutorials.map((t) => (t.id === tutorial.id ? tutorial : t));
    } else {
      tutorial.id = String(Date.now());
      mockTutorials.push(tutorial);
    }
  } else {
    if (tutorial.id) await api.put(`/admin/tutorials/${tutorial.id}`, tutorial);
    else await api.post('/admin/tutorials', tutorial);
  }
};

export const deleteTutorial = async (id) => {
  if (USE_MOCK) {
    await delay();
    mockTutorials = mockTutorials.filter((t) => t.id !== id);
  } else {
    await api.delete(`/admin/tutorials/${id}`);
  }
};

export const getSoftwareAdmin = async () => {
  if (USE_MOCK) {
    await delay();
    return mockSoftware;
  } else {
    const res = await api.get('/admin/software');
    return res.data;
  }
};

export const saveSoftware = async (item) => {
  if (USE_MOCK) {
    await delay();
    if (item.id) {
      mockSoftware = mockSoftware.map((s) => (s.id === item.id ? item : s));
    } else {
      item.id = String(Date.now());
      mockSoftware.push(item);
    }
  } else {
    if (item.id) await api.put(`/admin/software/${item.id}`, item);
    else await api.post('/admin/software', item);
  }
};

export const deleteSoftware = async (id) => {
  if (USE_MOCK) {
    await delay();
    mockSoftware = mockSoftware.filter((s) => s.id !== id);
  } else {
    await api.delete(`/admin/software/${id}`);
  }
};

export const getPublicationsAdmin = async () => {
  if (USE_MOCK) {
    await delay();
    return mockPublications;
  } else {
    const res = await api.get('/admin/publications');
    return res.data;
  }
};

export const savePublication = async (pub) => {
  if (USE_MOCK) {
    await delay();
    if (pub.id) {
      mockPublications = mockPublications.map((p) => (p.id === pub.id ? pub : p));
    } else {
      pub.id = String(Date.now());
      mockPublications.push(pub);
    }
  } else {
    if (pub.id) await api.put(`/admin/publications/${pub.id}`, pub);
    else await api.post('/admin/publications', pub);
  }
};

export const deletePublication = async (id) => {
  if (USE_MOCK) {
    await delay();
    mockPublications = mockPublications.filter((p) => p.id !== id);
  } else {
    await api.delete(`/admin/publications/${id}`);
  }
};

export const getPeopleAdmin = async () => {
  if (USE_MOCK) {
    await delay();
    return mockPeople;
  } else {
    const res = await api.get('/admin/people');
    return res.data;
  }
};

export const savePerson = async (person) => {
  if (USE_MOCK) {
    await delay();
    if (person.id) {
      mockPeople = mockPeople.map((item) => (item.id === person.id ? person : item));
    } else {
      person.id = String(Date.now());
      mockPeople.push(person);
    }
  } else {
    if (person.id) await api.put(`/admin/people/${person.id}`, person);
    else await api.post('/admin/people', person);
  }
};

export const deletePerson = async (id) => {
  if (USE_MOCK) {
    await delay();
    mockPeople = mockPeople.filter((person) => person.id !== id);
  } else {
    await api.delete(`/admin/people/${id}`);
  }
};

export const getSettings = async () => {
  if (USE_MOCK) {
    await delay();
    return mockSettings;
  } else {
    const res = await api.get('/admin/settings');
    return res.data;
  }
};

export const updateSettings = async (settings) => {
  if (USE_MOCK) {
    await delay();
    mockSettings = settings;
  } else {
    await api.put('/admin/settings', settings);
  }
};
