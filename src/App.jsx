import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-background font-body text-text transition-colors duration-300">

      <Navbar />

      <main>
        <Hero />

        <Features />
      </main>

      <Footer />

    </div>
  )
}

export default App