import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { Award, GraduationCap } from "lucide-react"

const certs = [
  {
    icon: GraduationCap,
    title: "200-Hour TTC",
    org: "The Yoga Institute, Mumbai",
    desc: "Foundational Teacher Training Course covering asana, pranayama, anatomy, and teaching methodology.",
  },
  {
    icon: Award,
    title: "900-Hour ATTC",
    org: "The Yoga Institute, Mumbai",
    desc: "Advanced Teacher Training Course — a deep mastery of classical yoga, philosophy, and therapeutic practice.",
  },
]

export function Credentials() {
  return (
    <section id="credentials" className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Training &amp; Certification
            </span>
            <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Rooted in authentic tradition
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              My teaching is grounded in rigorous training from The Yoga Institute, Mumbai,
              founded in 1918 — the oldest organized yoga centre in the world.
            </p>
          </Reveal>

          <div className="mt-9 flex flex-col gap-5">
            {certs.map((c, i) => (
              <Reveal key={c.title} delay={i * 130} as="div">
                <div className="flex gap-5 rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <c.icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground">{c.title}</h3>
                    <p className="text-sm font-medium text-accent">{c.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-xl">
              <Image
                src="/images/dancer-pose.jpg"
                alt="Purnima in Dancer Pose, a graceful standing backbend, on a rock amid mountain pines"
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
            </div>
            <div className="absolute -left-3 -bottom-3 hidden size-28 rounded-full border border-primary/20 bg-primary/5 md:block" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
