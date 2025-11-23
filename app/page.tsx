import Header from "@/src/components/Header"
import Hero from "@/src/components/Hero"
import About from "@/src/components/About"
import Projects from "@/src/components/Projects"
import Skills from "@/src/components/Skills"
import Contact from "@/src/components/Contact"
import Footer from "@/src/components/Footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}
