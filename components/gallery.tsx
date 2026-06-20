import Image from "next/image"
import { Reveal } from "@/components/reveal"

const shots = [
  {
    src: "/images/tree-pose.jpg",
    alt: "Tree Pose (Vrksasana) with hands in prayer overhead",
    label: "Vrksasana — Tree Pose",
  },
  {
    src: "/images/dancer-pose.jpg",
    alt: "Dancer Pose (Natarajasana), a standing backbend",
    label: "Natarajasana — Dancer Pose",
  },
  {
    src: "/images/meditation.jpg",
    alt: "Seated meditation with chin mudra",
    label: "Dhyana — Meditation",
  },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Practice in nature
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Moments of breath &amp; balance
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((shot, i) => (
            <Reveal key={shot.src} delay={i * 120} as="div">
              <figure className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-border shadow-sm">
                <Image
                  src={shot.src || "/placeholder.svg"}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/0 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 font-serif text-lg font-semibold text-card">
                  {shot.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
