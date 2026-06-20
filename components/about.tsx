import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { Leaf, Heart, Wind } from "lucide-react"

const pillars = [
  { icon: Wind, title: "Breath", text: "Pranayama to calm the mind and energize the body." },
  { icon: Leaf, title: "Movement", text: "Asanas aligned to your body, ability, and goals." },
  { icon: Heart, title: "Stillness", text: "Meditation and mindfulness for lasting inner peace." },
]

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16">
        <Reveal className="order-2 md:order-1">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-xl">
              <Image
                src="/images/meditation.jpg"
                alt="Purnima seated in meditation with chin mudra in a tranquil mountain forest"
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-3 -top-3 hidden size-24 rounded-full border border-accent/30 bg-accent/5 md:block" />
          </div>
        </Reveal>

        <div className="order-1 md:order-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Namaste, I&apos;m your guide
            </span>
            <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Yoga that meets you exactly where you are
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              At Light Up Yoga, my practice blends authentic, classical yoga with a gentle,
              modern approach. Whether you are taking your very first breath on the mat or
              deepening a lifelong practice, I create a safe, encouraging space for you to grow.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Trained at The Yoga Institute, Mumbai — one of the world&apos;s oldest organized
              yoga centres — I bring discipline, tradition, and heart to every session.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={260 + i * 100} as="div">
                <div className="h-full rounded-2xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <p.icon className="size-5" />
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
