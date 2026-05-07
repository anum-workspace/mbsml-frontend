import api from './api';

// Set to false to use real backend API
const USE_MOCK = false;

// Mock data for development (only when USE_MOCK = true)
const mockPosts = [
  {
    id: '1',
    title: 'Welcome to MBSML Lab Blog',
    slug: 'welcome-to-mbsml-lab-blog',
    content: '## Introduction\n\nWelcome to our lab blog...',
    excerpt: 'Welcome to our lab blog.',
    featuredImage: '',
    author: { id: '1', name: 'Admin User', avatar: '' },
    tags: ['announcement'],
    status: 'published',
    likesCount: 5,
    commentsCount: 2,
    isLiked: false,
    publishedAt: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
  },
];

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

export const getPosts = async (filters = {}, page = 1, limit = 10) => {
  if (USE_MOCK) {
    await delay();
    let filtered = [...mockPosts];
    if (filters.search) {
      const lower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) => p.title.toLowerCase().includes(lower) || p.content.toLowerCase().includes(lower),
      );
    }
    if (filters.tag && filters.tag !== '') {
      filtered = filtered.filter((p) => p.tags.includes(filters.tag));
    }
    if (filters.sort === 'latest') {
      filtered.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    }
    const total = filtered.length;
    const start = (page - 1) * limit;
    const paginated = filtered.slice(start, start + limit);
    const allTags = [...new Set(mockPosts.flatMap((p) => p.tags))];
    return {
      posts: paginated,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
      tags: allTags,
    };
  } else {
    const response = await api.get('/posts', { params: { ...filters, page, limit } });
    return response.data;
  }
};

export const getFeaturedPosts = async (limit = 3) => {
  if (USE_MOCK) {
    await delay();
    return mockPosts.filter((p) => p.status === 'published').slice(0, limit);
  } else {
    const response = await api.get('/posts/featured', { params: { limit } });
    return response.data;
  }
};

export const getPostBySlug = async (slug) => {
  if (USE_MOCK) {
    await delay();
    const post = mockPosts.find((p) => p.slug === slug && p.status === 'published');
    if (!post) throw new Error('Post not found');
    return post;
  } else {
    const response = await api.get(`/posts/${slug}`);
    return response.data;
  }
};

export const createPost = async (postData) => {
  if (USE_MOCK) {
    await delay();
    const newPost = {
      id: String(Date.now()),
      ...postData,
      slug: postData.slug || postData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      author: { id: '1', name: 'Current User' },
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: postData.status === 'published' ? new Date().toISOString() : null,
    };
    mockPosts.push(newPost);
    return newPost;
  } else {
    const response = await api.post('/posts', postData);
    return response.data;
  }
};

export const updatePost = async (id, postData) => {
  if (USE_MOCK) {
    await delay();
    const index = mockPosts.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Post not found');
    const updated = { ...mockPosts[index], ...postData, updatedAt: new Date().toISOString() };
    mockPosts[index] = updated;
    return updated;
  } else {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
  }
};

export const deletePost = async (id) => {
  if (USE_MOCK) {
    await delay();
    const index = mockPosts.findIndex((p) => p.id === id);
    if (index !== -1) mockPosts.splice(index, 1);
    return { success: true };
  } else {
    await api.delete(`/posts/${id}`);
  }
};

export const likePost = async (postId) => {
  if (USE_MOCK) {
    await delay();
    const post = mockPosts.find((p) => p.id === postId);
    if (!post) throw new Error('Post not found');
    post.isLiked = !post.isLiked;
    post.likesCount += post.isLiked ? 1 : -1;
    return { liked: post.isLiked, likesCount: post.likesCount };
  } else {
    const response = await api.post(`/posts/${postId}/like`);
    return response.data;
  }
};
