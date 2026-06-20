import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* soft background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 size-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 size-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-10">
        {/* Copy */}
        <div className="animate-fade-up text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Sparkles className="size-3.5" />
            Certified Yoga Teacher
          </span>

          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            Breathe. Balance. <span className="text-primary">Light up</span> from within.
          </h1>

          <p className="mx-auto mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground md:mx-0">
            Personalized yoga rooted in tradition — guiding you through breath, movement, and
            stillness. Practice with me online, offline, or in private one-on-one sessions.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03] sm:w-auto"
            >
              Start Your Journey
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:w-auto"
            >
              Explore Sessions
            </a>
          </div>

          <dl className="mt-10 flex items-center justify-center gap-8 md:justify-start">
            <div>
              <dt className="font-serif text-3xl font-semibold text-foreground">200H</dt>
              <dd className="text-xs uppercase tracking-wider text-muted-foreground">TTC Certified</dd>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <dt className="font-serif text-3xl font-semibold text-foreground">900H</dt>
              <dd className="text-xs uppercase tracking-wider text-muted-foreground">Advanced TTC</dd>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <dt className="font-serif text-3xl font-semibold text-foreground">3</dt>
              <dd className="text-xs uppercase tracking-wider text-muted-foreground">Ways to Practice</dd>
            </div>
          </dl>
        </div>

        {/* Image */}
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="animate-float">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-border shadow-2xl">
              <Image
                src="/images/tree-pose.jpg"
                alt="Purnima holding Tree Pose with hands in prayer overhead in a serene Himalayan forest"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
            </div>
          </div>

          {/* floating badge */}
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur md:left-0">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Sparkles className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="font-serif text-base font-semibold text-foreground">The Yoga Institute</p>
              <p className="text-xs text-muted-foreground">Mumbai — Certified Training</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
