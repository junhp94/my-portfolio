import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Experience from "../sections/Experience"
import Projects from "../sections/Projects"
import Skills from "../sections/Skills"
import Education from "../sections/Education"
import Contact from "../sections/Contact"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
