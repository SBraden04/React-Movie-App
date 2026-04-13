import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow">
      <Link to="/" className="text-xl font-bold tracking-tight hover:text-yellow-400 transition">
        Movie Reviews
      </Link>
    </nav>
  );
}
