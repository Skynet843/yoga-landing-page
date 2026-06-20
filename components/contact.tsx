import { Reveal } from "@/components/reveal"
import { Mail, Globe, MessageCircle, ArrowRight } from "lucide-react"

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@lightupyoga.in",
    href: "mailto:hello@lightupyoga.in",
  },
  {
    icon: Globe,
    label: "Website",
    value: "lightupyoga.in",
    href: "https://lightupyoga.in",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message to book",
    href: "https://wa.me/?text=Hi%20Light%20Up%20Yoga%2C%20I%27d%20like%20to%20book%20a%20session",
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-primary px-6 py-14 text-center text-primary-foreground md:px-14 md:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-primary-foreground/10 blur-3xl"
            />

            <span className="relative text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/80">
              Begin today
            </span>
            <h2 className="relative mt-4 text-balance font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Ready to roll out your mat?
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
              Let&apos;s find the practice that fits your life. Reach out and I&apos;ll help you
              choose between online, offline, or private sessions.
            </p>

            <div className="relative mt-10 grid gap-4 sm:grid-cols-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="group flex flex-col items-center gap-2 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-5 transition-colors hover:bg-primary-foreground/10"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary-foreground/15">
                    <c.icon className="size-5" />
                  </span>
                  <span className="text-xs uppercase tracking-wider text-primary-foreground/70">
                    {c.label}
                  </span>
                  <span className="text-sm font-semibold">{c.value}</span>
                </a>
              ))}
            </div>

            <a
              href="mailto:hello@lightupyoga.in"
              className="group relative mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground transition-transform duration-300 hover:scale-[1.04]"
            >
              Book Your First Session
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
