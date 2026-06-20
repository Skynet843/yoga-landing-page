import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Credentials } from "@/components/credentials"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <About />
      <Services />
      <Credentials />
      <Gallery />
      <Contact />
      <SiteFooter />
    </main>
  )
}
