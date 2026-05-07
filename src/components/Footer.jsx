const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Molecular Biophysics and Soft-Matter Lab
      </div>
    </footer>
  );
};

export default Footer;
