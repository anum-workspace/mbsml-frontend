import api from './api';

const USE_MOCK = false; // Set false when backend ready

// Mock data for current user (persists in localStorage)
let mockCurrentUser = null;

// Fake user data for posts, comments, likes
let mockUserPosts = [
  {
    id: 'post1',
    title: 'My First Post',
    slug: 'my-first-post',
    status: 'published',
    createdAt: '2025-01-01',
    likesCount: 5,
    commentsCount: 2,
  },
  {
    id: 'post2',
    title: 'Draft Post',
    slug: 'draft-post',
    status: 'draft',
    createdAt: '2025-01-15',
    likesCount: 0,
    commentsCount: 0,
  },
];

let mockUserComments = [
  {
    id: 'c1',
    content: 'Great tutorial!',
    post: { id: 'p1', title: 'GROMACS Tutorial' },
    createdAt: '2025-01-10',
  },
];

let mockLikedPosts = [
  {
    id: 'p2',
    title: 'Charmm-GUI Setup',
    slug: 'charmm-gui-setup',
    author: 'Admin',
    likesCount: 10,
  },
];

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

export const updateProfile = async (data) => {
  if (USE_MOCK) {
    await delay();
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
      const { state } = JSON.parse(stored);
      state.user = { ...state.user, ...data };
      localStorage.setItem('auth-storage', JSON.stringify({ state }));
      mockCurrentUser = state.user;
    }
    return mockCurrentUser;
  } else {
    const response = await api.put('/users/me', data);
    return response.data;
  }
};

export const changePassword = async (currentPassword, newPassword) => {
  if (USE_MOCK) {
    await delay();
    if (currentPassword !== 'password') throw new Error('Current password incorrect');
    return { message: 'Password changed' };
  } else {
    const response = await api.post('/users/me/change-password', { currentPassword, newPassword });
    return response.data;
  }
};

export const getUserPosts = async () => {
  if (USE_MOCK) {
    await delay();
    return mockUserPosts;
  } else {
    const response = await api.get('/users/me/posts');
    return response.data;
  }
};

export const getUserComments = async () => {
  if (USE_MOCK) {
    await delay();
    return mockUserComments;
  } else {
    const response = await api.get('/users/me/comments');
    return response.data;
  }
};

export const getUserLikedPosts = async () => {
  if (USE_MOCK) {
    await delay();
    return mockLikedPosts;
  } else {
    const response = await api.get('/users/me/likes');
    return response.data;
  }
};

export const deleteUserPost = async (postId) => {
  if (USE_MOCK) {
    await delay();
    mockUserPosts = mockUserPosts.filter((p) => p.id !== postId);
    return { success: true };
  } else {
    await api.delete(`/users/me/posts/${postId}`);
  }
};
