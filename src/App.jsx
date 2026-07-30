import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="bg-cream text-ink min-h-screen selection:bg-gold selection:text-ink">
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      <CustomCursor />
      <Navbar />
      <main style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <Hero />
        <About />
        <Projects />
        <Education />
        <Contact />
      </main>
    </div>
  )
}

export default App