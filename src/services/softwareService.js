export const getSoftware = async () => {
  return [
    {
      id: 1,
      name: 'MBSML-Tools',
      version: '1.0.0',
      description: 'Python toolkit for membrane analysis.',
      repositoryUrl: 'https://github.com/mbsml/tools',
      documentationUrl: 'https://mbsml.github.io/tools',
    },
    {
      id: 2,
      name: 'PoreDetect',
      version: '0.2',
      description: 'Pore detection in MD simulations.',
      repositoryUrl: 'https://github.com/mbsml/poredetect',
    },
  ];
};
