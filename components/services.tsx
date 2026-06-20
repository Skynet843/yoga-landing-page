import { Reveal } from "@/components/reveal"
import { Video, Users, UserRound, Check } from "lucide-react"

const services = [
  {
    icon: Video,
    title: "Online Sessions",
    desc: "Practice live from anywhere in the world over video, with real-time guidance and adjustments.",
    points: ["Live one-on-one or group", "Flexible time zones", "Recorded for revision"],
    featured: false,
  },
  {
    icon: UserRound,
    title: "Private Tutoring",
    desc: "Fully personalized programs designed around your body, goals, and pace for the deepest results.",
    points: ["Tailored sequences", "Goal-focused plans", "Dedicated attention"],
    featured: true,
  },
  {
    icon: Users,
    title: "Offline Sessions",
    desc: "In-person practice that focuses on alignment, breath, and presence in a calm, grounded space.",
    points: ["Hands-on alignment", "Group or individual", "Community energy"],
    featured: false,
  },
]

export function Services() {
  return (
    <section id="services" className="relative bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Ways to practice
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Choose the journey that fits your life
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Every session is thoughtfully designed for your level — beginner to advanced — with
            care, patience, and authentic technique.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} as="article">
              <div
                className={[
                  "flex h-full flex-col rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1.5",
                  s.featured
                    ? "border-primary bg-primary text-primary-foreground shadow-2xl"
                    : "border-border bg-card text-foreground shadow-sm",
                ].join(" ")}
              >
                {s.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                    Most Popular
                  </span>
                )}
                <span
                  className={[
                    "flex size-12 items-center justify-center rounded-2xl",
                    s.featured ? "bg-primary-foreground/15 text-primary-foreground" : "bg-primary/10 text-primary",
                  ].join(" ")}
                >
                  <s.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold">{s.title}</h3>
                <p
                  className={[
                    "mt-2 text-sm leading-relaxed",
                    s.featured ? "text-primary-foreground/80" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {s.desc}
                </p>

                <ul className="mt-6 flex flex-col gap-3">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm">
                      <span
                        className={[
                          "flex size-5 shrink-0 items-center justify-center rounded-full",
                          s.featured ? "bg-primary-foreground/20" : "bg-primary/10",
                        ].join(" ")}
                      >
                        <Check className={s.featured ? "size-3 text-primary-foreground" : "size-3 text-primary"} />
                      </span>
                      <span className={s.featured ? "text-primary-foreground/90" : "text-foreground/80"}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={[
                    "mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03]",
                    s.featured
                      ? "bg-primary-foreground text-primary"
                      : "bg-primary text-primary-foreground",
                  ].join(" ")}
                >
                  Enquire Now
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
