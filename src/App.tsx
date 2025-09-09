import Navbar from "./components/navbar/Navbar"
import Home from "./components/home/Home"
import Footer from "./components/footer/Footer"

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App
