import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Components/About'
import Feedback from './Components/Feedback'
import Services from './Components/Services'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Feedback />
      <Services />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}

export default App
