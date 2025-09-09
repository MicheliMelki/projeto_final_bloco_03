export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center bg-gray-100">
      <h2 className="text-4xl font-bold mb-4 text-blue-700">Bem-vindo à Farmácia Online</h2>
      <p className="text-lg mb-6">Aqui você encontra tudo para sua saúde e bem-estar.</p>
      <div className="flex gap-4">
        <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">Home</button>
        <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">Cadastrar</button>
      </div>
    </div>
  )
}
