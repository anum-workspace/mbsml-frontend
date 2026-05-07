import api from './api';

const USE_MOCK = false;

// Mock data store: comments keyed by postSlug
let mockComments = {
  'welcome-to-mbsml-lab-blog': [
    {
      id: 'c1',
      postId: 'welcome-to-mbsml-lab-blog',
      author: { id: '1', name: 'Admin User', avatar: '' },
      content: 'Great first post! Looking forward to more content.',
      parentId: null,
      likesCount: 3,
      isLiked: false,
      createdAt: new Date(Date.now() - 6 * 24 * 3600000).toISOString(),
      replies: [
        {
          id: 'c2',
          postId: 'welcome-to-mbsml-lab-blog',
          author: { id: '2', name: 'Test User', avatar: '' },
          content: 'Thank you! More coming soon.',
          parentId: 'c1',
          likesCount: 1,
          isLiked: false,
          createdAt: new Date(Date.now() - 5 * 24 * 3600000).toISOString(),
          replies: [],
        },
      ],
    },
    {
      id: 'c3',
      postId: 'welcome-to-mbsml-lab-blog',
      author: { id: '3', name: 'Guest', avatar: '' },
      content: 'This is very helpful.',
      parentId: null,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
      replies: [],
    },
  ],
  'charmm-gui-md-setup': [
    {
      id: 'c4',
      postId: 'charmm-gui-md-setup',
      author: { id: '1', name: 'Admin User', avatar: '' },
      content: 'Check the protocol section for details.',
      parentId: null,
      likesCount: 2,
      isLiked: false,
      createdAt: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
      replies: [],
    },
  ],
};

let nextCommentId = 10;

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

export const getComments = async (postSlug, page = 1, limit = 20) => {
  if (USE_MOCK) {
    await delay();
    let comments = mockComments[postSlug] || [];
    const buildTree = (items, parentId = null) => {
      return items
        .filter((item) => item.parentId === parentId)
        .map((item) => ({ ...item, replies: buildTree(items, item.id) }));
    };
    const nested = buildTree(comments);
    const total = nested.length;
    const start = (page - 1) * limit;
    const paginated = nested.slice(start, start + limit);
    return {
      comments: paginated,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  } else {
    const response = await api.get(`/posts/${postSlug}/comments`, { params: { page, limit } });
    return response.data;
  }
};

export const addComment = async (postSlug, content, parentId = null) => {
  if (USE_MOCK) {
    await delay();
    const stored = localStorage.getItem('auth-storage');
    let user = null;
    if (stored) {
      const { state } = JSON.parse(stored);
      user = state.user;
    }
    if (!user) throw new Error('You must be logged in');
    const newComment = {
      id: String(nextCommentId++),
      postId: postSlug,
      author: { id: user.id, name: user.name, avatar: user.avatar || '' },
      content,
      parentId,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      replies: [],
    };
    if (!mockComments[postSlug]) mockComments[postSlug] = [];
    mockComments[postSlug].push(newComment);
    return newComment;
  } else {
    const response = await api.post(`/posts/${postSlug}/comments`, { content, parentId });
    return response.data;
  }
};

export const likeComment = async (commentId) => {
  if (USE_MOCK) {
    await delay();
    let found = null;
    for (const postSlug in mockComments) {
      const comment = mockComments[postSlug].find((c) => c.id === commentId);
      if (comment) {
        found = comment;
        break;
      }
    }
    if (!found) throw new Error('Comment not found');
    const liked = !found.isLiked;
    found.isLiked = liked;
    found.likesCount += liked ? 1 : -1;
    return { liked, likesCount: found.likesCount };
  } else {
    const response = await api.post(`/comments/${commentId}/like`);
    return response.data;
  }
};

export const deleteComment = async (commentId) => {
  if (USE_MOCK) {
    await delay();
    for (const postSlug in mockComments) {
      mockComments[postSlug] = mockComments[postSlug].filter((c) => c.id !== commentId);
    }
    return { success: true };
  } else {
    await api.delete(`/comments/${commentId}`);
  }
};
