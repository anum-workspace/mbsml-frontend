import { create } from 'zustand';

const useCommentStore = create((set, get) => ({
  comments: [],
  loading: false,
  error: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  fetchComments: async (postSlug, page = 1) => {
    set({ loading: true });
    try {
      const { getComments } = await import('../services/commentService');
      const { comments, pagination } = await getComments(postSlug, page);
      set((state) => ({
        comments: page === 1 ? comments : [...state.comments, ...comments],
        pagination,
        loading: false,
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  addComment: async (postId, content, parentId = null) => {
    set({ loading: true });
    try {
      const { addComment } = await import('../services/commentService');
      const newComment = await addComment(postId, content, parentId);
      // Refresh comments to show new one
      await get().fetchComments(postId, get().pagination.page);
      set({ loading: false });
      return newComment;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  likeComment: async (commentId) => {
    try {
      const { likeComment } = await import('../services/commentService');
      const result = await likeComment(commentId);
      // Update local like count
      set((state) => ({
        comments: state.comments.map((c) => {
          if (c.id === commentId) {
            return { ...c, isLiked: result.liked, likesCount: result.likesCount };
          }
          // Also update nested replies (if any)
          if (c.replies) {
            const updateReplies = (replies) =>
              replies.map((r) => {
                if (r.id === commentId)
                  return { ...r, isLiked: result.liked, likesCount: result.likesCount };
                if (r.replies) return { ...r, replies: updateReplies(r.replies) };
                return r;
              });
            return { ...c, replies: updateReplies(c.replies) };
          }
          return c;
        }),
      }));
    } catch (error) {
      console.error('Like error:', error);
    }
  },

  deleteComment: async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    set({ loading: true });
    try {
      const { deleteComment } = await import('../services/commentService');
      await deleteComment(commentId);
      set({ loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  clearComments: () =>
    set({ comments: [], pagination: { page: 1, limit: 20, total: 0, pages: 0 } }),
}));

export default useCommentStore;
