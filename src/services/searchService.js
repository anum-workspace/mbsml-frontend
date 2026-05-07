import { getPosts } from './postService';
import { getTutorials } from './tutorialService';

export const searchAll = async (query) => {
  // In mock mode, fetch all posts and tutorials and filter client-side
  // In real mode, this would call backend search endpoints
  const [posts, tutorials] = await Promise.all([
    getPosts({ search: query }, 1, 100), // get up to 100 results
    getTutorials({ search: query }),
  ]);
  return { posts: posts.posts || [], tutorials: tutorials || [] };
};
