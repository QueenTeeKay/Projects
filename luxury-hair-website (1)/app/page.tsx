import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Collection } from "@/components/collection"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Collection />
      <section id="about">
        <About />
      </section>
      <Footer />
    </main>
  )
}
