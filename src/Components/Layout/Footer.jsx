export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>
        <p className="mt-1 text-sm text-gray-500">
          Built with React + TailwindCSS 🚀 + TanStack Query🌟
        </p>
      </div>
    </footer>
  );
};
