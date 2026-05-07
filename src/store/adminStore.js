import { create } from 'zustand';

const useAdminStore = create((set, get) => ({
  // Users
  users: [],
  usersLoading: false,
  fetchUsers: async () => {
    set({ usersLoading: true });
    try {
      const { getUsers } = await import('../services/adminService');
      const users = await getUsers();
      set({ users, usersLoading: false });
    } catch (error) {
      console.error(error);
      set({ usersLoading: false });
    }
  },
  updateUserRole: async (userId, role) => {
    try {
      const { updateUserRole } = await import('../services/adminService');
      await updateUserRole(userId, role);
      await get().fetchUsers();
    } catch (error) {
      console.error(error);
    }
  },
  deleteUser: async (userId) => {
    if (!confirm('Delete this user?')) return;
    try {
      const { deleteUser } = await import('../services/adminService');
      await deleteUser(userId);
      await get().fetchUsers();
    } catch (error) {
      console.error(error);
    }
  },

  // Posts (all posts, not just published)
  allPosts: [],
  allPostsLoading: false,
  fetchAllPosts: async () => {
    set({ allPostsLoading: true });
    try {
      const { getAllPosts } = await import('../services/adminService');
      const posts = await getAllPosts();
      set({ allPosts: posts, allPostsLoading: false });
    } catch (error) {
      console.error(error);
      set({ allPostsLoading: false });
    }
  },
  updatePostStatus: async (postId, status) => {
    try {
      const { updatePostStatus } = await import('../services/adminService');
      await updatePostStatus(postId, status);
      await get().fetchAllPosts();
    } catch (error) {
      console.error(error);
    }
  },
  deletePostAdmin: async (postId) => {
    if (!confirm('Delete this post?')) return;
    try {
      const { deletePostAdmin } = await import('../services/adminService');
      await deletePostAdmin(postId);
      await get().fetchAllPosts();
    } catch (error) {
      console.error(error);
    }
  },

  // Comments
  allComments: [],
  allCommentsLoading: false,
  fetchAllComments: async () => {
    set({ allCommentsLoading: true });
    try {
      const { getAllComments } = await import('../services/adminService');
      const comments = await getAllComments();
      set({ allComments: comments, allCommentsLoading: false });
    } catch (error) {
      console.error(error);
      set({ allCommentsLoading: false });
    }
  },
  deleteCommentAdmin: async (commentId) => {
    if (!confirm('Delete this comment?')) return;
    try {
      const { deleteCommentAdmin } = await import('../services/adminService');
      await deleteCommentAdmin(commentId);
      await get().fetchAllComments();
    } catch (error) {
      console.error(error);
    }
  },

  // Static content
  staticContent: {},
  contentLoading: false,
  fetchStaticContent: async (pageKey) => {
    set({ contentLoading: true });
    try {
      const { getStaticContent } = await import('../services/adminService');
      const content = await getStaticContent(pageKey);
      set({ staticContent: { ...get().staticContent, [pageKey]: content }, contentLoading: false });
    } catch (error) {
      console.error(error);
      set({ contentLoading: false });
    }
  },
  updateStaticContent: async (pageKey, content) => {
    try {
      const { updateStaticContent } = await import('../services/adminService');
      await updateStaticContent(pageKey, content);
      await get().fetchStaticContent(pageKey);
    } catch (error) {
      console.error(error);
    }
  },

  // Tutorials
  tutorials: [],
  tutorialsLoading: false,
  fetchTutorials: async () => {
    set({ tutorialsLoading: true });
    try {
      const { getTutorialsAdmin } = await import('../services/adminService');
      const tutorials = await getTutorialsAdmin();
      set({ tutorials, tutorialsLoading: false });
    } catch (error) {
      console.error(error);
      set({ tutorialsLoading: false });
    }
  },
  saveTutorial: async (tutorial) => {
    try {
      const { saveTutorial } = await import('../services/adminService');
      await saveTutorial(tutorial);
      await get().fetchTutorials();
    } catch (error) {
      console.error(error);
    }
  },
  deleteTutorial: async (id) => {
    if (!confirm('Delete this tutorial?')) return;
    try {
      const { deleteTutorial } = await import('../services/adminService');
      await deleteTutorial(id);
      await get().fetchTutorials();
    } catch (error) {
      console.error(error);
    }
  },

  // Software
  software: [],
  softwareLoading: false,
  fetchSoftware: async () => {
    set({ softwareLoading: true });
    try {
      const { getSoftwareAdmin } = await import('../services/adminService');
      const software = await getSoftwareAdmin();
      set({ software, softwareLoading: false });
    } catch (error) {
      console.error(error);
      set({ softwareLoading: false });
    }
  },
  saveSoftware: async (item) => {
    try {
      const { saveSoftware } = await import('../services/adminService');
      await saveSoftware(item);
      await get().fetchSoftware();
    } catch (error) {
      console.error(error);
    }
  },
  deleteSoftware: async (id) => {
    if (!confirm('Delete this software entry?')) return;
    try {
      const { deleteSoftware } = await import('../services/adminService');
      await deleteSoftware(id);
      await get().fetchSoftware();
    } catch (error) {
      console.error(error);
    }
  },

  // Publications
  publications: [],
  pubsLoading: false,
  fetchPublications: async () => {
    set({ pubsLoading: true });
    try {
      const { getPublicationsAdmin } = await import('../services/adminService');
      const pubs = await getPublicationsAdmin();
      set({ publications: pubs, pubsLoading: false });
    } catch (error) {
      console.error(error);
      set({ pubsLoading: false });
    }
  },
  savePublication: async (pub) => {
    try {
      const { savePublication } = await import('../services/adminService');
      await savePublication(pub);
      await get().fetchPublications();
    } catch (error) {
      console.error(error);
    }
  },
  deletePublication: async (id) => {
    if (!confirm('Delete this publication?')) return;
    try {
      const { deletePublication } = await import('../services/adminService');
      await deletePublication(id);
      await get().fetchPublications();
    } catch (error) {
      console.error(error);
    }
  },

  // People
  people: [],
  peopleLoading: false,
  fetchPeople: async () => {
    set({ peopleLoading: true });
    try {
      const { getPeopleAdmin } = await import('../services/adminService');
      const people = await getPeopleAdmin();
      set({ people, peopleLoading: false });
    } catch (error) {
      console.error(error);
      set({ peopleLoading: false });
    }
  },
  savePerson: async (person) => {
    try {
      const { savePerson } = await import('../services/adminService');
      await savePerson(person);
      await get().fetchPeople();
    } catch (error) {
      console.error(error);
    }
  },
  deletePerson: async (id) => {
    if (!confirm('Delete this team member?')) return;
    try {
      const { deletePerson } = await import('../services/adminService');
      await deletePerson(id);
      await get().fetchPeople();
    } catch (error) {
      console.error(error);
    }
  },

  // Settings
  settings: {},
  settingsLoading: false,
  fetchSettings: async () => {
    set({ settingsLoading: true });
    try {
      const { getSettings } = await import('../services/adminService');
      const settings = await getSettings();
      set({ settings, settingsLoading: false });
    } catch (error) {
      console.error(error);
      set({ settingsLoading: false });
    }
  },
  updateSettings: async (settings) => {
    try {
      const { updateSettings } = await import('../services/adminService');
      await updateSettings(settings);
      await get().fetchSettings();
    } catch (error) {
      console.error(error);
    }
  },
}));

export default useAdminStore;
