import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center bg-gray-100">
      <h2 className="text-4xl font-bold mb-4 text-blue-700">
        Bem-vindo à Farmácia Online
      </h2>
      <p className="text-lg mb-6">
        Aqui você encontra tudo para sua saúde e bem-estar.
      </p>
      <div className="flex gap-4">
        <Link to="/cadastrar">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Cadastrar
          </button>
        </Link>
      </div>
    </div>
  );
}
