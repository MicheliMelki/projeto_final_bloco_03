import { Link } from 'react-router-dom';
import { Plus, House } from '@phosphor-icons/react';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">Farmácia Online</h1>
      <div className="flex gap-2">
        <Link to="/" className="flex items-center px-3 py-1 bg-blue-800 rounded hover:bg-blue-700">
          <House size={20} className="mr-1" /> Home
        </Link>
        <Link to="/cadastrar" className="flex items-center px-3 py-1 bg-blue-800 rounded hover:bg-blue-700">
          <Plus size={20} className="mr-1" /> Cadastrar
        </Link>
      </div>
    </nav>
  );
}
