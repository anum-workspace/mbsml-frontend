import { create } from 'zustand';

const usePostStore = create((set, get) => ({
  posts: [],
  currentPost: null,
  tags: [],
  pagination: { page: 1, limit: 10, total: 0, pages: 0 },
  filters: { search: '', tag: '', sort: 'latest' },
  loading: false,
  error: null,

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  setFilters: (filters) => {
    const { page, ...nextFilters } = filters;
    set({
      filters: { ...get().filters, ...nextFilters },
      pagination: { ...get().pagination, page: page || 1 },
    });
  },

  fetchPosts: async () => {
    set({ loading: true });
    try {
      const { getPosts } = await import('../services/postService');
      const { posts, pagination, tags } = await getPosts(get().filters, get().pagination.page);
      set({ posts, pagination, tags, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchPostBySlug: async (slug) => {
    set({ loading: true });
    try {
      const { getPostBySlug } = await import('../services/postService');
      const post = await getPostBySlug(slug);
      set({ currentPost: post, loading: false });
      return post;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  createPost: async (postData) => {
    set({ loading: true });
    try {
      const { createPost } = await import('../services/postService');
      const newPost = await createPost(postData);
      set({ loading: false });
      return newPost;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  updatePost: async (id, postData) => {
    set({ loading: true });
    try {
      const { updatePost } = await import('../services/postService');
      const updated = await updatePost(id, postData);
      set({ loading: false });
      return updated;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  deletePost: async (id) => {
    set({ loading: true });
    try {
      const { deletePost } = await import('../services/postService');
      await deletePost(id);
      set({ loading: false });
      // Refresh list after delete
      get().fetchPosts();
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  clearCurrentPost: () => set({ currentPost: null }),
}));

export default usePostStore;
