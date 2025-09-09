import { Plus, MagnifyingGlass } from '@phosphor-icons/react';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">Farmácia Online</h1>
      <div>
        <button className="mr-2 px-3 py-1 bg-blue-800 rounded">
          <MagnifyingGlass size={20} /> Buscar
        </button>
        <button className="px-3 py-1 bg-blue-800 rounded">
          <Plus size={20} /> Cadastrar
        </button>
      </div>
    </nav>
  );
}
