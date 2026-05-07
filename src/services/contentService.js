const mockContent = {
  home: '# Welcome to MBSML Lab\n\nWe study **molecular biophysics** and **soft matter**.\n\n## Latest Updates\n\n- Check our new posts!\n- Watch tutorials.',
  research:
    '## Research Areas\n\n### Membrane Biophysics\nWe investigate peptide-membrane interactions using simulations.\n\n### Protein Dynamics\nUsing coarse-grained and all-atom MD.',
  about:
    '## About the Lab\n\nFounded in 2020, our lab focuses on understanding physical principles of biological systems.',
  resources: '## Resources\n\n- Simulation protocols\n- Software tools\n- Public datasets',
};

export const getPageContent = async (pageKey) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ content: mockContent[pageKey] || '# Content coming soon' });
    }, 100);
  });
};
