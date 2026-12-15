import { useState, useEffect, useRef, useCallback, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Facebook,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessagesSquare,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sprout,
  Twitter,
  Users,
  X,
  Youtube,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  org,
  logo,
  heroImage,
  contact,
  navigation,
  heroCopy,
  aboutSection,
  commitments,
  approachSteps,
  audiences,
  focusAreas,
  programmes,
  pastProjects,
  sdgs,
  aboutPage,
} from "@/org.config";



function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" aria-label={`${org.name} home`} className="inline-flex shrink-0 items-center">
      <img
        src={logo.url}
        alt={`${org.name} — ${org.fullName}`}
        width={160}
        height={160}
        className={footer ? "h-16 w-16 object-contain" : "h-14 w-14 object-contain sm:h-16 sm:w-16"}
      />
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-sm">

      {/* ── Top bar ── */}
      <div className="bg-navy text-white/80">
        <div className="mx-auto flex h-9 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Contact info */}
          <div className="flex items-center gap-5 text-[12px]">
            <a
              href={`mailto:${contact.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-white sm:flex"
            >
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone.split(" /")[0]}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 shrink-0" aria-hidden="true" />
              {contact.phone.split(" /")[0]}
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="transition-colors hover:text-white"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="transition-colors hover:text-white"
            >
              <Facebook className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter / X"
              className="transition-colors hover:text-white"
            >
              <Twitter className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="transition-colors hover:text-white"
            >
              <Youtube className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div className="bg-white">
        <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">

          {/* ── Brand ── */}
          <Link to="/" aria-label={`${org.name} home`} className="group flex shrink-0 items-center gap-3">
            <img
              src={logo.url}
              alt={`${org.name} logo`}
              width={120}
              height={120}
              className="h-11 w-11 rounded-full object-contain"
            />
            <div className="hidden border-l border-border/60 pl-3 sm:block">
              <span className="block font-display text-[13px] font-bold leading-tight text-navy">
                {org.fullName}
              </span>
            </div>
          </Link>

          {/* ── Desktop nav — pill background ── */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center rounded-full bg-primary px-2 py-1.5 lg:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-4 py-2 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-white/20"
                activeProps={{ className: "bg-white/25 text-white", "data-active": "" } as any}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* ── Right cluster ── */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative hidden lg:flex items-center">
              {searchOpen ? (
                <div className="flex items-center gap-1">
                  <input
                    autoFocus
                    type="search"
                    placeholder="Search…"
                    onBlur={() => setSearchOpen(false)}
                    className="h-9 w-44 rounded-full border border-border/60 bg-muted px-4 text-[13px] outline-none focus:border-primary xl:w-56"
                  />
                  <button
                    aria-label="Close search"
                    onClick={() => setSearchOpen(false)}
                    className="grid size-9 place-items-center rounded-full text-foreground/60 hover:bg-muted"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  aria-label="Open search"
                  onClick={() => setSearchOpen(true)}
                  className="grid size-10 place-items-center rounded-full text-foreground/70 transition hover:bg-muted"
                >
                  <Search className="size-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Donate CTA */}
            <Link
              to="/partnerships"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-md shadow-primary/20 transition hover:bg-primary/90 hover:shadow-lg lg:inline-flex"
            >
              Donate Now <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>

            {/* Mobile: "Partner" pill + hamburger */}
            <Link
              to="/partnerships"
              className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary/90 sm:inline-flex lg:hidden"
            >
              Donate
            </Link>
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full border border-border/60 text-foreground transition hover:bg-muted lg:hidden"
            >
              {menuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border/60 bg-white px-5 pb-5 pt-2 lg:hidden"
        >
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="flex items-center border-b border-border/40 py-3.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/partnerships"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Donate Now <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 border-b border-navy-foreground/20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.1fr] lg:gap-12">
          <div className="max-w-sm">
            <BrandLogo footer />
            <p className="mt-5 text-sm leading-7 text-navy-foreground/75">
              {org.name} is committed to eradicating poverty by empowering widows, orphans, and the less privileged through skills acquisition, education support, and entrepreneurship that builds lasting self-reliance.
            </p>
          </div>
          <div>
            <h2 className="font-display text-base font-bold">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-foreground/75">
              {navigation.slice(1, 6).map((item) => (
                <li key={item.to}><Link className="transition-colors hover:text-navy-foreground" to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-base font-bold">Our focus</h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-foreground/75">
              {focusAreas.map((item) => (
                <li key={item.number}><Link className="transition-colors hover:text-navy-foreground" to="/work">{item.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-base font-bold">Get in touch</h2>
            <ul className="mt-4 space-y-4 text-sm text-navy-foreground/75">
              <li className="flex items-start gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /><a href={`tel:${contact.phone}`} className="hover:text-navy-foreground">{contact.phone}</a></li>
              <li className="flex items-start gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /><a href={`mailto:${contact.email}`} className="break-all hover:text-navy-foreground">{contact.email}</a></li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /><span>{contact.address}</span></li>
              <li><a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-navy-foreground hover:text-primary"><MessageCircle className="size-4" aria-hidden="true" /> WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-navy-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {org.name} — {org.fullName}. All Rights Reserved.</p>
          <p>{contact.location}</p>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] ${light ? "text-primary" : "text-primary"}`}>
      <span className="h-px w-7 bg-primary" aria-hidden="true" />{children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px] ${light ? "text-navy-foreground" : "text-navy"}`}>{title}</h2>
      {description ? <p className={`mt-5 max-w-2xl text-base leading-7 ${centered ? "mx-auto" : ""} ${light ? "text-navy-foreground/75" : "text-muted-foreground"}`}>{description}</p> : null}
    </div>
  );
}

function PartnershipBand() {
  return (
    <section className="relative overflow-hidden px-5 py-20 text-white sm:px-8 lg:py-28" style={{ background: "linear-gradient(135deg, oklch(0.38 0.11 240) 0%, oklch(0.50 0.11 215) 50%, oklch(0.62 0.12 185) 100%)" }}>
      <div className="relative mx-auto grid max-w-[1260px] items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Collective action</p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[48px]">
            Together, we can end poverty —<br className="hidden sm:block" /> one life at a time.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
            Ending poverty takes shared commitment and meaningful partnership. When we equip people with skills and education, whole communities rise. Let’s talk about the lives we can change together.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/partnerships"
            className="btn-sweep inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-shadow duration-200 hover:shadow-xl"
          >
            Partner with {org.name} <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="btn-sweep inline-flex items-center gap-2 rounded-full border border-white/50 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
          >
            Talk to our team
          </Link>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-describedby="form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-foreground">Full name
          <Input name="name" autoComplete="name" required minLength={2} maxLength={120} className="mt-2 min-h-12 bg-background" placeholder="Your name" />
        </label>
        <label className="block text-sm font-semibold text-foreground">Email address
          <Input name="email" type="email" autoComplete="email" required maxLength={254} className="mt-2 min-h-12 bg-background" placeholder="you@example.com" />
        </label>
        <label className="block text-sm font-semibold text-foreground">Phone number
          <Input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={32} className="mt-2 min-h-12 bg-background" placeholder="Your phone number" />
        </label>
        <label className="block text-sm font-semibold text-foreground">Subject / nature of inquiry
          <Input name="subject" required minLength={3} maxLength={160} className="mt-2 min-h-12 bg-background" placeholder="How can we work together?" />
        </label>
      </div>
      <label className="block text-sm font-semibold text-foreground">Message
        <Textarea name="message" required minLength={10} maxLength={4000} rows={5} className="mt-2 resize-y bg-background" placeholder="Tell us a little about your inquiry" />
      </label>
      <Button type="submit" className="min-h-12 px-6">Send message <Send aria-hidden="true" /></Button>
      <p id="form-status" role="status" aria-live="polite" className="text-sm leading-6 text-muted-foreground">
        {submitted ? (
          <>This form is not connected to message delivery, so your message was not sent. Please email <a className="font-semibold text-primary underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a> or reach us on <a className="font-semibold text-primary underline underline-offset-4" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>.</>
        ) : "Your message will not be sent until this form is connected. You can reach us directly by email or WhatsApp."}
      </p>
    </form>
  );
}

function ContactDetails() {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-primary"><Phone className="size-4" aria-hidden="true" /></span>
        <div><h3 className="font-display text-sm font-semibold text-white">Phone / WhatsApp</h3><a className="mt-0.5 inline-block text-sm text-white/70 hover:text-white" href={`tel:${contact.phone}`}>{contact.phone}</a></div>
      </div>
      <div className="flex items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-primary"><Mail className="size-4" aria-hidden="true" /></span>
        <div><h3 className="font-display text-sm font-semibold text-white">Email</h3><a className="mt-0.5 inline-block break-all text-sm text-white/70 hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a></div>
      </div>
      <div className="flex items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-primary"><MapPin className="size-4" aria-hidden="true" /></span>
        <div><h3 className="font-display text-sm font-semibold text-white">Address</h3><p className="mt-0.5 max-w-xs text-sm leading-6 text-white/70">{contact.address}</p></div>
      </div>
    </div>
  );
}

function ContactSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-navy px-5 py-16 text-white sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1260px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — heading + description */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Get in touch</p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px]">
              Let’s connect.<br />Let’s collaborate.<br />Let’s create impact.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-white/70">
              Have a question about our work or interested in collaboration? We would love to hear from you.
            </p>
          </div>
          {/* Right — contact details + CTAs */}
          <div className="rounded-2xl bg-white/5 p-8">
            <ContactDetails />
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-8">
              <Button asChild className="min-h-11 bg-primary px-5 text-sm font-semibold hover:bg-primary/90">
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp
                </a>
              </Button>
              {compact && (
                <Button asChild variant="outline" className="min-h-11 border-white/30 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10 hover:text-white">
                  <Link to="/contact">Visit contact page <ArrowRight className="size-4" aria-hidden="true" /></Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageCard({
  image,
  alt,
  eyebrow,
  title,
  description,
  to,
}: {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  description: string;
  to: "/work" | "/partnerships";
}) {
  return (
    <article className="group min-w-0 border border-border bg-background transition-shadow duration-300 hover:shadow-lg">
      <div className="overflow-hidden">
        <img src={image} alt={alt} loading="lazy" width={1920} height={1280} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
      </div>
      <div className="p-6 sm:p-7">
        {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{eyebrow}</p> : null}
        <h3 className="mt-2 font-display text-xl font-bold text-navy">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
        <Button asChild variant="link" className="mt-4 h-auto p-0 text-sm font-semibold text-primary">
          <Link to={to}>Explore this focus area <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </div>
    </article>
  );
}

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry?.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.12, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

// ─── Impact pillars ───────────────────────────────────────────────────────────
const impactPillars = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6} stroke="currentColor" className="size-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
      </svg>
    ),
    label: "Community Impact",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6} stroke="currentColor" className="size-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l6.16-3.422A12.083 12.083 0 0121 12.5c0 2.485-1.636 4.585-3.84 5.422M12 20v-6m0 6l-6.16-3.422A12.083 12.083 0 013 12.5c0-2.485 1.636-4.585 3.84-5.422" />
      </svg>
    ),
    label: "Quality Education",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6} stroke="currentColor" className="size-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    label: "A Hopeful Future",
  },
] as const;

// ─── Hero slideshow ───────────────────────────────────────────────────────────
const heroSlides = [
  {
    src: "/hero7.jpg",
    alt: "A joyful child — the future MDRF exists to protect",
    position: "object-center",
  },
  {
    src: "/hero11.jpg",
    alt: "A mother holding her children — families MDRF exists to lift out of poverty",
    position: "object-[62%_center]",
  },
] as const;

const HERO_INTERVAL = 6000;

function PremiumHero() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0); // bumping this re-triggers text animation
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const advance = useCallback(() => {
    setCurrent((c) => (c + 1) % heroSlides.length);
    setAnimKey((k) => k + 1);
  }, []);

  const goTo = useCallback((i: number) => {
    setCurrent(i);
    setAnimKey((k) => k + 1);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(advance, HERO_INTERVAL);
  }, [advance]);

  useEffect(() => {
    timerRef.current = setInterval(advance, HERO_INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [advance]);

  return (
    <section
      className="relative isolate overflow-hidden bg-[#0b1824]"
      aria-label="MDRF hero"
      style={{ minHeight: "calc(100vh - 72px)" }}
    >
      {/* ── Slides ── */}
      {heroSlides.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== current}
          className="absolute inset-0 -z-10 transition-opacity duration-[1100ms] ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            width={1920}
            height={1080}
            fetchPriority={i === 0 ? "high" : undefined}
            loading={i === 0 ? "eager" : "lazy"}
            className={`h-full w-full object-cover ${slide.position}`}
            style={{ filter: "grayscale(100%)" }}
          />
        </div>
      ))}

      {/* ── Gradient overlay ── */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: [
            "linear-gradient(105deg,",
            "  rgba(11,24,36,0.97) 0%,",
            "  rgba(11,24,36,0.92) 25%,",
            "  rgba(11,24,36,0.70) 42%,",
            "  rgba(11,24,36,0.35) 60%,",
            "  rgba(11,24,36,0.08) 78%,",
            "  transparent 92%",
            ")",
          ].join(""),
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-40"
        style={{ background: "linear-gradient(to top, rgba(11,24,36,0.70) 0%, transparent 100%)" }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div
        className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-between px-6 pb-10 pt-14 sm:px-10 lg:px-14 lg:py-20"
        style={{ minHeight: "calc(100vh - 72px)" }}
      >
        <div className="flex flex-1 flex-col justify-center">
          <div className="max-w-[600px]">

            {/* Eyebrow */}
            <div
              className="flex items-center gap-3 opacity-0"
              style={{ animation: "fadeSlideUp 0.6s 0.1s ease forwards" }}
            >
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
                Together we can
              </p>
            </div>

            {/* Headline — word-by-word drop on each slide */}
            <h1
              className="mt-5 font-extrabold leading-[1.08] text-white"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "clamp(3rem, 6.5vw, 85px)",
              }}
              aria-label="Giving Help To Those People Who Need It."
            >
              {/* Line 1: Giving Help */}
              <span className="block overflow-hidden">
                {["Giving", "Help"].map((word, wi) => (
                  <span
                    key={`${animKey}-l1-${wi}`}
                    className="inline-block"
                    style={{
                      animation: `wordDrop 0.55s ${0.15 + wi * 0.09}s cubic-bezier(0.22,1,0.36,1) both`,
                      marginRight: "0.22em",
                    }}
                  >
                    {word}
                  </span>
                ))}
              </span>

              {/* Line 2: To Those */}
              <span className="block overflow-hidden">
                {["To", "Those"].map((word, wi) => (
                  <span
                    key={`${animKey}-l2-${wi}`}
                    className="inline-block"
                    style={{
                      animation: `wordDrop 0.55s ${0.28 + wi * 0.09}s cubic-bezier(0.22,1,0.36,1) both`,
                      marginRight: "0.22em",
                    }}
                  >
                    {word}
                  </span>
                ))}
              </span>

              {/* Line 3: People — accent teal, then Who Need It. */}
              <span className="block overflow-hidden">
                {[
                  { word: "People", accent: true },
                  { word: "Who",    accent: false },
                  { word: "Need",   accent: false },
                  { word: "It.",    accent: false },
                ].map(({ word, accent }, wi) => (
                  <span
                    key={`${animKey}-l3-${wi}`}
                    className="inline-block"
                    style={{
                      animation: `wordDrop 0.55s ${0.40 + wi * 0.09}s cubic-bezier(0.22,1,0.36,1) both`,
                      marginRight: "0.22em",
                      color: accent ? "oklch(0.72 0.12 185)" : "white",
                    }}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h1>

            {/* Subtext */}
            <p
              key={`${animKey}-sub`}
              className="mt-6 max-w-[400px] text-[15px] leading-[1.8] text-white/65"
              style={{ animation: "fadeSlideUp 0.7s 0.72s ease both" }}
            >
              We equip widows, orphans, and vulnerable children with the skills,
              education, and support they need to earn a living, stay in school,
              and build a future beyond poverty.
            </p>

            {/* CTAs */}
            <div
              key={`${animKey}-cta`}
              className="mt-9 flex flex-wrap items-center gap-4"
              style={{ animation: "fadeSlideUp 0.7s 0.84s ease both" }}
            >
              <Link
                to="/about"
                className="btn-sweep inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[14px] font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Discover our mission
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-3 text-[14px] font-semibold text-white/65 transition-all duration-200 hover:text-white"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 transition-all duration-200 hover:border-white/50 hover:bg-white/10">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4 translate-x-0.5" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Our work
              </Link>
            </div>

          </div>
        </div>

        {/* Bottom row — pillars + dot indicators */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-7">

          {/* Impact pillars */}
          <div className="flex flex-wrap gap-6">
            {impactPillars.map((pillar) => (
              <div key={pillar.label} className="flex items-center gap-2 text-white/55">
                <span className="text-primary">{pillar.icon}</span>
                <span className="text-[12px] font-semibold tracking-wide">{pillar.label}</span>
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slide indicators">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={[
                  "rounded-full transition-all duration-300",
                  i === current ? "h-2.5 w-7 bg-primary" : "h-2.5 w-2.5 bg-white/30 hover:bg-white/55",
                ].join(" ")}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

// ─── Mission section (Section 02) ────────────────────────────────────────────
const missionCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-7" aria-hidden="true">
        <path d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-4-3.5A9 9 0 0112 20a9 9 0 004-1.5" />
      </svg>
    ),
    title: "Education Support",
    text: "We pay tuition and exam fees and provide writing materials so orphans and less privileged children can stay in school and build a future beyond poverty.",
    // soft teal tint — brand primary
    bg: "oklch(0.96 0.045 185)",
    iconBg: "oklch(0.72 0.12 185)",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-7" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Women Empowerment",
    text: "Through skills acquisition in fashion design, catering, graphics, and more, we equip widows and vulnerable women to earn a living and provide for their families.",
    // soft navy tint — brand secondary
    bg: "oklch(0.94 0.025 240)",
    iconBg: "oklch(0.38 0.11 240)",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-7" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: "Health & Relief",
    text: "We provide free medical outreach, delivery kits, food relief, and direct financial support to reach the most vulnerable with dignity and practical care.",
    // warm blush tint
    bg: "oklch(0.96 0.025 25)",
    iconBg: "oklch(0.49 0.19 25)",
  },
] as const;

function MissionSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section
      id="welcome"
      className="overflow-hidden bg-white"
      aria-labelledby="mission-heading"
    >
      <div
        ref={ref}
        className="mx-auto max-w-[1340px] px-6 py-20 sm:px-10 lg:py-28 xl:px-12"
      >

        {/* ── Centred header ── */}
        <div
          className="mx-auto max-w-2xl text-center"
          style={inView ? { animation: "revealUp 0.7s ease both" } : { opacity: 0 }}
        >
          {/* Caveat superscript */}
          <p
            className="inline-flex items-center gap-2 text-primary"
            style={{ fontFamily: "'Caveat', cursive", fontSize: "24px", fontWeight: 600 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Empowering Communities Since 2017
          </p>

          {/* Nunito 55px heading */}
          <h2
            id="mission-heading"
            className="mt-3 font-extrabold leading-[1.08] text-[#0b1824]"
            style={{ fontFamily: "'Nunito', sans-serif", fontSize: "clamp(2.2rem, 4vw, 55px)" }}
          >
            Foundation With A{" "}
            <span style={{ color: "oklch(0.72 0.12 185)" }}>Difference</span>
          </h2>

          {/* Nunito 16px subtext */}
          <p
            className="mt-4 leading-[1.8] text-[#4b5563]"
            style={{ fontFamily: "'Nunito', sans-serif", fontSize: "16px" }}
          >
            MDRF exists to break the cycle of poverty by empowering those society often
            overlooks — widows, orphans, and less privileged children. Through skills
            acquisition, education support, and direct relief, we help vulnerable people
            learn, earn, and build self-sustained lives.
          </p>
        </div>

        {/* ── Three premium cards ── */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {missionCards.map(({ icon, title, text, bg, iconBg }, i) => (
            <article
              key={title}
              className="card-lift group relative flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-8 transition-all duration-300"
              style={
                inView
                  ? { animation: `revealUp 0.65s ${0.12 + i * 0.12}s ease both` }
                  : { opacity: 0 }
              }
            >
              {/* Top colour band */}
              <div
                className="absolute inset-x-0 top-0 h-1 rounded-t-2xl transition-all duration-300 group-hover:h-1.5"
                style={{ background: iconBg }}
                aria-hidden="true"
              />

              {/* Icon */}
              <span
                className="mt-4 grid size-14 place-items-center rounded-xl text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
                style={{ background: iconBg }}
              >
                {icon}
              </span>

              {/* Number watermark */}
              <span
                className="absolute right-6 top-5 font-display text-[5rem] font-extrabold leading-none tabular-nums opacity-[0.04] transition-opacity duration-300 group-hover:opacity-[0.07]"
                style={{ color: iconBg }}
                aria-hidden="true"
              >
                0{i + 1}
              </span>

              {/* Title */}
              <h3
                className="mt-6 font-extrabold leading-tight text-[#0b1824]"
                style={{ fontFamily: "'Nunito', sans-serif", fontSize: "21px" }}
              >
                {title}
              </h3>

              {/* Thin divider */}
              <div
                className="mt-4 h-px w-10 transition-all duration-300 group-hover:w-16"
                style={{ background: iconBg }}
                aria-hidden="true"
              />

              {/* Description */}
              <p
                className="mt-4 flex-1 leading-[1.75] text-[#4b5563]"
                style={{ fontFamily: "'Nunito', sans-serif", fontSize: "15px" }}
              >
                {text}
              </p>

              {/* Subtle bottom tint */}
              <div
                className="absolute inset-x-0 bottom-0 h-24 rounded-b-2xl opacity-30"
                style={{ background: `linear-gradient(to top, ${bg}, transparent)` }}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

// ─── About split section (Section 02b) ───────────────────────────────────────
function AboutSplitSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  const reveal = (delay: number) =>
    inView ? { animation: `revealUp 0.7s ${delay}s ease both` } : { opacity: 0 };

  return (
    <section className="overflow-hidden bg-[#faf9f7]" aria-labelledby="about-split-heading">
      <div
        ref={ref}
        className="mx-auto grid max-w-[1340px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:py-28 xl:px-12"
      >

        {/* ══ LEFT — photo collage ══ */}
        <div className="relative" style={reveal(0)}>

          {/* Main large image */}
          <div className="img-zoom relative overflow-hidden rounded-2xl">
            <img
              src="/women.jpg"
              alt="MDRF team on a community empowerment visit with women in Niger State"
              width={1920} height={1080} loading="lazy"
              className="w-full object-cover"
              style={{ height: "420px" }}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#0b1824]/30 rounded-2xl" aria-hidden="true" />
            {/* Play button */}
            <Link
              to="/work"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid size-16 place-items-center rounded-full border-2 border-white bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-110"
              aria-label="See our work"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 translate-x-0.5" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </Link>
          </div>

          {/* Top-left inset photo */}
          <div className="img-zoom absolute -top-5 -left-5 hidden h-36 w-36 overflow-hidden rounded-xl border-4 border-white shadow-xl sm:block">
            <img
              src="/young people.jpg"
              alt="Young women — MDRF beneficiaries"
              width={400} height={400} loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Bottom-right inset photo */}
          <div className="img-zoom absolute -bottom-5 -right-5 hidden h-40 w-44 overflow-hidden rounded-xl border-4 border-white shadow-xl sm:block">
            <img
              src="/New hero.jpg"
              alt="MDRF team at a foundation event"
              width={400} height={400} loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Vertical dark banner */}
          <div
            className="absolute -left-4 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-lg px-3 py-6 lg:flex"
            style={{ background: "oklch(0.38 0.11 240)", writingMode: "vertical-rl" }}
            aria-hidden="true"
          >
            <span
              className="select-none text-[12px] font-bold uppercase tracking-[0.2em] text-white/70"
              style={{ transform: "rotate(180deg)" }}
            >
              we give{" "}
              <span style={{ color: "oklch(0.72 0.12 185)" }}>support</span>
              {" "}to those in need
            </span>
          </div>

        </div>

        {/* ══ RIGHT — content ══ */}
        <div className="flex flex-col gap-0">

          {/* Caveat eyebrow */}
          <p
            className="inline-flex items-center gap-2 text-primary"
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "24px",
              fontWeight: 600,
              ...(reveal(0.1) as React.CSSProperties),
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5 shrink-0" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Empowering Lives Since 2017
          </p>

          {/* Nunito heading */}
          <h2
            id="about-split-heading"
            className="mt-3 font-extrabold leading-[1.1] text-[#0b1824]"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "clamp(2rem, 3.8vw, 48px)",
              ...(reveal(0.14) as React.CSSProperties),
            }}
          >
            Helping Each Other Can Make{" "}
            <span style={{ color: "oklch(0.72 0.12 185)" }}>Communities</span>
            {" "}Better
          </h2>

          {/* Subtext */}
          <p
            className="mt-4 leading-[1.8] text-[#4b5563]"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "16px",
              ...(reveal(0.2) as React.CSSProperties),
            }}
          >
            MDRF exists to break the cycle of poverty by empowering those society often
            overlooks. Through skills acquisition, education support, and direct relief,
            we help vulnerable people learn, earn, and build self-sustained lives.
          </p>

          {/* Two mini features */}
          <div
            className="mt-8 grid grid-cols-2 gap-5"
            style={reveal(0.26) as React.CSSProperties}
          >
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
                  </svg>
                ),
                title: "Skills Training",
                text: "Practical vocational skills that open doors to income and independence.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Direct Support",
                text: "Hands-on relief and financial support delivered with dignity.",
              },
            ].map(({ icon, title, text }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-xl text-primary" style={{ background: "oklch(0.96 0.045 185)" }}>
                  {icon}
                </span>
                <div>
                  <p className="font-extrabold text-[#0b1824]" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "15px" }}>{title}</p>
                  <p className="mt-0.5 leading-snug text-[#4b5563]" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "13px" }}>{text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Checklist */}
          <ul
            className="mt-7 space-y-3"
            style={reveal(0.32) as React.CSSProperties}
          >
            {[
              "Reached vulnerable families across Niger State, Nasarawa State & the FCT.",
              "Provided free education materials to hundreds of less privileged children.",
              "Delivered free health outreach to communities who cannot afford care.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-3" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="leading-snug text-[#374151]" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "15px" }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA row */}
          <div
            className="mt-9 flex flex-wrap items-center gap-6"
            style={reveal(0.38) as React.CSSProperties}
          >
            <Link
              to="/about"
              className="btn-sweep inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-white shadow-md shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "15px" }}
            >
              More About Us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:08033449569"
              className="flex items-center gap-3 transition-colors duration-200 hover:text-primary"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-primary text-primary">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9ca3af]">Phone</p>
                <p className="font-bold text-[#0b1824]" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "15px" }}>08033449569</p>
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

// ─── Projects carousel (Section 03b) ─────────────────────────────────────────
const projectCards = [
  {
    tag: "Education",
    tagColor: "oklch(0.72 0.12 185)",
    image: "/MDRF/IMG-20231021-WA0049.jpg",
    alt: "MDRF exercise books distribution at Angwa Rimi Primary School",
    title: "Exercise Books Distribution",
    description: "Free exercise books and writing materials distributed to hundreds of less privileged pupils in Suleja.",
    location: "Angwa Rimi, Kwamba — Niger State",
  },
  {
    tag: "Health",
    tagColor: "oklch(0.38 0.11 240)",
    image: "/MDRF/IMG-20231021-WA0041.jpg",
    alt: "MDRF free medical outreach in Kwamba, Suleja",
    title: "Free Medical Outreach",
    description: "Free blood pressure screening and medical consultations for community members who cannot afford healthcare.",
    location: "Kwamba, Suleja — Niger State",
  },
  {
    tag: "Maternal",
    tagColor: "oklch(0.72 0.12 185)",
    image: "/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM.jpeg",
    alt: "MDRF delivery kits distribution at General Hospital Tafa LGA",
    title: "Delivery Kits for Pregnant Women",
    description: "Essential delivery kits distributed to expectant mothers at General Hospital Angwa Yakubu.",
    location: "Tafa LGA — Niger State",
  },
  {
    tag: "Empowerment",
    tagColor: "oklch(0.49 0.19 25)",
    image: "/MDRF/IMG-20231107-WA0052.jpg",
    alt: "MDRF women empowerment programme event",
    title: "Women Empowerment Programme",
    description: "Major empowerment event equipping widows and vulnerable women with skills and knowledge to earn a living.",
    location: "Suleja — Niger State",
  },
  {
    tag: "Drug Awareness",
    tagColor: "oklch(0.38 0.11 240)",
    image: "/MDRF/NDLEA 4.jfif",
    alt: "MDRF and NDLEA drug abuse enlightenment campaign",
    title: "Anti-Drug Abuse Campaign",
    description: "Public enlightenment seminar against drug abuse in collaboration with NDLEA, reaching community members.",
    location: "Suleja — Niger State",
  },
  {
    tag: "Relief",
    tagColor: "oklch(0.72 0.12 185)",
    image: "/MDRF/IMG-20240810-WA0040.jpg",
    alt: "MDRF food and relief distribution",
    title: "Food & Relief Distribution",
    description: "Food items and essential supplies distributed to families in need across the community.",
    location: "Karu — Nasarawa State",
  },
  {
    tag: "Events",
    tagColor: "oklch(0.49 0.19 25)",
    image: "/MDRF/HHH (4).JPG",
    alt: "MDRF foundation awards and recognition ceremony",
    title: "Foundation Awards Ceremony",
    description: "MDRF recognised with an Award of Honour for outstanding contributions to poverty alleviation.",
    location: "Abuja — FCT",
  },
  {
    tag: "Support",
    tagColor: "oklch(0.38 0.11 240)",
    image: "/MDRF/MRS JUMAI PIC 1.jpg",
    alt: "MDRF financial support to widows",
    title: "Financial Support to Widows",
    description: "Direct financial support delivered to widows and less privileged individuals in their homes.",
    location: "Minna — Niger State",
  },
] as const;

function ProjectsCarousel() {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 340 : -340, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-[#faf9f7] py-20 lg:py-28" aria-labelledby="projects-carousel-heading">
      <div ref={ref} className="mx-auto max-w-[1340px] px-6 sm:px-10 xl:px-12">

        {/* Header */}
        <div
          className="flex flex-wrap items-end justify-between gap-6"
          style={inView ? { animation: "revealUp 0.7s ease both" } : { opacity: 0 }}
        >
          <div>
            <p
              className="inline-flex items-center gap-2 text-primary"
              style={{ fontFamily: "'Caveat', cursive", fontSize: "24px", fontWeight: 600 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Our Past Projects
            </p>
            <h2
              id="projects-carousel-heading"
              className="mt-2 font-extrabold leading-[1.1] text-[#0b1824]"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "clamp(1.8rem, 3.2vw, 46px)" }}
            >
              Work We Have Done{" "}
              <span style={{ color: "oklch(0.72 0.12 185)" }}>In Communities</span>
            </h2>
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="grid size-11 place-items-center rounded-full border border-[#e5e7eb] bg-white text-[#0b1824] transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="grid size-11 place-items-center rounded-full bg-primary text-white transition-all duration-200 hover:bg-primary/85"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable track */}
        <div
          ref={trackRef}
          className="mt-10 flex gap-5 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
        >
          {projectCards.map((card, i) => (
            <article
              key={card.title}
              className="card-lift group flex w-[300px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white"
              style={{
                scrollSnapAlign: "start",
                ...(inView ? { animation: `revealUp 0.55s ${0.05 + i * 0.06}s ease both` } : { opacity: 0 }),
              }}
            >
              {/* Image */}
              <div className="img-zoom relative overflow-hidden" style={{ height: "200px" }}>
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                {/* Tag pill */}
                <span
                  className="absolute left-3 top-3 rounded-full px-3 py-1 text-[12px] font-bold text-white shadow-sm"
                  style={{ background: card.tagColor, fontFamily: "'Nunito', sans-serif" }}
                >
                  {card.tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3
                  className="font-extrabold leading-snug text-[#0b1824]"
                  style={{ fontFamily: "'Nunito', sans-serif", fontSize: "17px" }}
                >
                  {card.title}
                </h3>
                <p
                  className="mt-2 flex-1 leading-[1.65] text-[#4b5563]"
                  style={{ fontFamily: "'Nunito', sans-serif", fontSize: "13.5px" }}
                >
                  {card.description}
                </p>
                {/* Location */}
                <div className="mt-4 flex items-center gap-1.5 border-t border-[#f3f4f6] pt-4 text-primary">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  <span
                    className="truncate font-semibold"
                    style={{ fontFamily: "'Nunito', sans-serif", fontSize: "12px" }}
                  >
                    {card.location}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View all link */}
        <div
          className="mt-8 flex justify-center"
          style={inView ? { animation: "revealUp 0.6s 0.3s ease both" } : { opacity: 0 }}
        >
          <Link
            to="/work"
            className="btn-sweep inline-flex items-center gap-2 rounded-full border border-primary px-7 py-3 font-bold text-primary transition-colors duration-300 hover:text-white"
            style={{ fontFamily: "'Nunito', sans-serif", fontSize: "15px" }}
          >
            View All Projects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  );
}

// ─── CTA Banner — three-panel split (Section 03c) ────────────────────────────
function CtaBannerSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ minHeight: "380px" }}
      aria-label="Partner and volunteer call to action"
    >
      {/* ── Three panels ── */}
      <div className="grid h-full min-h-[380px] lg:grid-cols-[1fr_1.1fr_1fr]">

        {/* ═══ LEFT — dark navy overlay ═══ */}
        <div className="relative flex flex-col justify-center overflow-hidden px-10 py-16">
          {/* Background photo */}
          <img
            src="/MDRF/IMG-20231107-WA0049.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-[#0b1824]/88" aria-hidden="true" />
          {/* Jagged right edge — SVG clip */}
          <div
            className="absolute inset-y-0 right-0 hidden w-10 lg:block"
            style={{
              clipPath: "polygon(0 0, 60% 5%, 40% 12%, 70% 20%, 30% 28%, 65% 36%, 35% 44%, 60% 52%, 40% 60%, 70% 68%, 25% 76%, 55% 84%, 45% 92%, 60% 100%, 0 100%)",
              background: "#0b1824",
              zIndex: 2,
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <div
            className="relative z-10"
            style={inView ? { animation: "revealUp 0.7s 0.1s ease both" } : { opacity: 0 }}
          >
            {/* Icon */}
            <div className="mb-5 inline-flex size-14 items-center justify-center rounded-full border-2 border-primary text-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-7" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <p
              className="text-white/65"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "14px" }}
            >
              We empower those society overlooks
            </p>
            <h2
              className="mt-2 font-extrabold leading-tight text-white"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "clamp(1.5rem, 2.5vw, 32px)" }}
            >
              Become A Volunteer?
            </h2>
            <Link
              to="/contact"
              className="btn-sweep mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "14px" }}
            >
              Contact Now <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* ═══ CENTRE — B&W photo with play button ═══ */}
        <div className="relative hidden overflow-hidden lg:flex lg:items-center lg:justify-center">
          <img
            src="/hero13.jpg"
            alt="A community member MDRF exists to serve"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ filter: "grayscale(100%)" }}
          />
          {/* Semi-dark scrim */}
          <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
          {/* Play button */}
          <Link
            to="/work"
            className="relative z-10 grid size-16 place-items-center rounded-full border-2 border-white bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-primary hover:border-primary"
            aria-label="See our work"
            style={inView ? { animation: "popIn 0.6s 0.3s ease both" } : { opacity: 0 }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 translate-x-0.5" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </Link>
        </div>

        {/* ═══ RIGHT — teal overlay ═══ */}
        <div className="relative flex flex-col justify-center overflow-hidden px-10 py-16">
          {/* Background photo */}
          <img
            src="/MDRF/IMG-20240810-WA0015.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Teal overlay */}
          <div className="absolute inset-0" style={{ background: "oklch(0.38 0.11 240 / 0.90)" }} aria-hidden="true" />
          {/* Jagged left edge */}
          <div
            className="absolute inset-y-0 left-0 hidden w-10 lg:block"
            style={{
              clipPath: "polygon(100% 0, 40% 5%, 60% 12%, 30% 20%, 70% 28%, 35% 36%, 65% 44%, 40% 52%, 60% 60%, 30% 68%, 75% 76%, 45% 84%, 55% 92%, 40% 100%, 100% 100%)",
              background: "oklch(0.38 0.11 240)",
              zIndex: 2,
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <div
            className="relative z-10"
            style={inView ? { animation: "revealUp 0.7s 0.2s ease both" } : { opacity: 0 }}
          >
            {/* Icon */}
            <div className="mb-5 inline-flex size-14 items-center justify-center rounded-full border-2 border-primary text-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-7" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
              </svg>
            </div>
            <p
              className="text-white/65"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "14px" }}
            >
              Help us reach more communities
            </p>
            <h2
              className="mt-2 font-extrabold leading-tight text-white"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "clamp(1.5rem, 2.5vw, 32px)" }}
            >
              Partner With Us?
            </h2>
            <Link
              to="/partnerships"
              className="btn-sweep mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "14px",
                background: "oklch(0.72 0.12 185)",
              }}
            >
              Get In Touch <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── Philosophy section (Section 03 — What Guides Us) ────────────────────────
const philosophyPrinciples = [
  {
    number: "01",
    title: "Empowerment",
    description:
      "Equipping people with practical skills so they can earn a living and provide for themselves.",
  },
  {
    number: "02",
    title: "Education",
    description:
      "Keeping children in school and opening doors to a future beyond poverty.",
  },
  {
    number: "03",
    title: "Compassion",
    description:
      "Reaching the most vulnerable with dignity, respect, and practical support.",
  },
  {
    number: "04",
    title: "Self-Reliance",
    description:
      "Building livelihoods that last long beyond our intervention.",
  },
] as const;

function PhilosophySection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      className="bg-white"
      aria-labelledby="philosophy-heading"
    >
      <div
        ref={ref}
        className="mx-auto max-w-[1340px] px-6 py-20 sm:px-10 lg:py-28 xl:px-12"
      >

        {/* ── Header row ── */}
        <div
          className="grid gap-8 border-b border-[#e5e7eb] pb-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
          style={inView ? { animation: "revealUp 0.7s 0s ease both" } : { opacity: 0 }}
        >
          {/* Left — eyebrow + headline */}
          <div>
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              What guides us
            </p>
            <h2
              id="philosophy-heading"
              className="mt-5 font-display font-extrabold leading-[1.06] text-[#0b1824]"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.4rem)" }}
            >
              Four commitments.{" "}
              <br className="hidden lg:block" />
              <span style={{ color: "oklch(0.72 0.12 185)" }}>
                One mission
              </span>{" "}
              to end poverty.
            </h2>
          </div>

          {/* Right — supporting text */}
          <div className="flex items-end">
            <p className="max-w-xl text-[16px] leading-[1.85] text-[#4b5563]">
              The principles that shape how we serve vulnerable people and
              build lasting change. Each one is inseparable from the others —
              together they form a single, coherent commitment to human dignity.
            </p>
          </div>
        </div>

        {/* ── Four principles grid ── */}
        <div className="mt-0 grid divide-y divide-[#e5e7eb] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {philosophyPrinciples.map(({ number, title, description }, i) => (
            <article
              key={number}
              className="card-lift group relative px-6 py-12 sm:border-r sm:border-[#e5e7eb] sm:last:border-r-0 lg:px-8 lg:py-14"
              style={
                inView
                  ? { animation: `revealUp 0.65s ${0.1 + i * 0.1}s ease both` }
                  : { opacity: 0 }
              }
            >
              {/* Number — oversized, light, turns teal on hover */}
              <span
                className="block font-display text-[4.5rem] font-extrabold leading-none tabular-nums text-[#f3f4f6] transition-colors duration-300 group-hover:text-[oklch(0.92_0.045_185)]"
                aria-hidden="true"
              >
                {number}
              </span>

              {/* Thin accent line — grows on hover */}
              <div
                className="mt-5 h-[2px] w-8 origin-left bg-primary transition-all duration-300 group-hover:w-14"
                aria-hidden="true"
              />

              {/* Title */}
              <h3
                className="mt-5 font-display text-[1.15rem] font-bold uppercase tracking-[0.06em] text-[#0b1824]"
              >
                {title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-[14.5px] leading-[1.75] text-[#4b5563]">
                {description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <PremiumHero />

      <MissionSection />

      <AboutSplitSection />

      <ProjectsCarousel />

      <CtaBannerSection />

      <PartnershipBand />
      <ContactSection compact />
    </>
  );
}

function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="bg-navy px-5 py-20 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1260px]">
        <p className="mb-6 text-xs font-semibold text-white/50">
          <Link to="/" className="hover:text-white/80">Home</Link>
          <ChevronRight className="mx-1 inline size-3" aria-hidden="true" />
          <span className="text-white/80">{eyebrow}</span>
        </p>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-[60px]">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}

function SplitImageSection({
  eyebrow,
  title,
  image,
  alt,
  children,
  reversed = false,
}: {
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  children: ReactNode;
  reversed?: boolean;
}) {
  return (
    <section className="px-5 py-16 sm:px-8 lg:py-24">
      <div className={`mx-auto grid max-w-[1260px] items-center gap-10 lg:grid-cols-2 lg:gap-20 ${reversed ? "lg:[&>div:first-child]:order-2" : ""}`}>
        <div className="img-zoom overflow-hidden rounded-2xl">
          <img src={image} alt={alt} width={1920} height={1280} loading="lazy" className="aspect-[5/4] w-full object-cover" />
        </div>
        <div><SectionHeading eyebrow={eyebrow} title={title} /><div className="mt-6 space-y-4 text-[15px] leading-7 text-muted-foreground">{children}</div></div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A foundation for empowerment, education, and lasting self-reliance." description={`${org.fullName} (${org.name}) is a non-governmental organization registered in 2017 (CAC/IT/NO. 95713) to empower and train the less privileged — widows, orphans, and vulnerable children — so they can build self-sustained lives and rise out of poverty.`} />

      <SplitImageSection eyebrow="Our story" title="Change begins with the people others overlook." image="/About.jpg" alt="MDRF founder and team member at an organisational event">
        <p>MDRF was founded in 2017 to empower and train the less privileged in society — enabling them to become self-sustained and break free from poverty. In our few years of operation, we have carried out interventionist programmes across education and skills acquisition in Niger State, Nasarawa State, and the FCT.</p>
        <p>We focus on the people most often left behind: widows struggling to provide for their families, orphans with no one to pay their school fees, and children growing up in homes that cannot afford the basics. By giving them skills to earn and keeping them in school, we help them build futures that poverty would otherwise take away.</p>
      </SplitImageSection>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Our purpose</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              A clear purpose, guided by<br className="hidden sm:block" /> compassion and action.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Our work centres on empowering the less privileged through skills acquisition, education, entrepreneurship, and relief that leads to lasting self-reliance.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="flex flex-col rounded-xl border-t-4 border-primary bg-background p-8 shadow-sm">
              <span className="grid size-11 place-items-center rounded-lg bg-green-soft text-primary"><Compass className="size-5" aria-hidden="true" /></span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy">Vision</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{aboutPage.vision}</p>
            </article>
            <article className="flex flex-col rounded-xl border-t-4 border-navy bg-background p-8 shadow-sm">
              <span className="grid size-11 place-items-center rounded-lg bg-green-soft text-navy"><BookOpen className="size-5" aria-hidden="true" /></span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy">Mission</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{aboutPage.mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Our values</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">The principles behind our work.</h2>
          </div>
          <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {aboutPage.values.map((value) => (
              <p key={value} className="flex items-center gap-3 border-b border-border py-5 font-display text-base font-semibold text-navy">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-white"><Check className="size-3" aria-hidden="true" /></span>
                {value}
              </p>
            ))}
          </div>
        </div>
      </section>

      <PartnershipBand />
    </>
  );
}

// ─── Project Showcase ────────────────────────────────────────────────────────

const showcaseProjects = [
  {
    tag: "Maternal Health",
    title: "Delivery Kits Distribution to Pregnant Women",
    location: "General Hospital Angwa Yakubu, Tafa LGA — Niger State",
    year: "2026",
    description:
      "MDRF distributed delivery kits to pregnant women at General Hospital Angwa Yakubu, Tafa LGA — ensuring expectant mothers have the essential supplies they need for safe delivery, regardless of their economic circumstances.",
    lead: "/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM.jpeg",
    photos: [
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.34 AM.jpeg",   alt: "MDRF team with hospital staff at General Hospital Angwa Yakubu" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM (1).jpeg", alt: "MDRF founder with hospital staff during delivery kit distribution" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM (2).jpeg", alt: "Delivery kit being handed to a pregnant woman" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM (3).jpeg", alt: "MDRF volunteer presenting a delivery kit" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.36 AM (1).jpeg", alt: "Pregnant woman receiving delivery kit from MDRF" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.36 AM.jpeg",   alt: "Distribution of delivery kits at the maternity ward" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.37 AM (1).jpeg", alt: "MDRF team at the hospital maternity unit" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.37 AM (2).jpeg", alt: "Another beneficiary receiving her delivery kit" },
      { src: "/1a/WhatsApp Image 2026-12-02 at 8.23.37 AM.jpeg",   alt: "MDRF team group photo at General Hospital Tafa LGA" },
    ],
  },
  {
    tag: "Education & Health",
    title: "Exercise Books Distribution & Medical Outreach",
    location: "Gangaru, Minna — Niger State",
    year: "2026",
    description:
      "MDRF distributed free exercise books and writing materials to pupils in Gangaru, Minna while simultaneously running a free medical outreach for the community — a combined intervention serving both education and health needs.",
    lead: "/MDRF/20260114-113155.png",
    photos: [
      { src: "/MDRF/20260114-113013.png", alt: "Exercise books distribution at Gangaru, Minna" },
      { src: "/MDRF/20260114-113407.png", alt: "MDRF team at distribution point Gangaru" },
      { src: "/MDRF/20260114-113513.png", alt: "Medical outreach at Gangaru community" },
      { src: "/1b/WhatsApp Image 2026-12-02 at 8.24.43 AM.jpeg",   alt: "Medical outreach in progress" },
      { src: "/1b/WhatsApp Image 2026-12-02 at 8.24.44 AM (1).jpeg", alt: "Free health check for community members" },
      { src: "/1b/WhatsApp Image 2026-12-02 at 8.24.45 AM (1).jpeg", alt: "MDRF health team at outreach" },
      { src: "/1b/WhatsApp Image 2026-12-02 at 8.24.45 AM (2).jpeg", alt: "Community members served at Gangaru" },
      { src: "/1c/WhatsApp Image 2026-12-02 at 8.24.46 AM (1).jpeg", alt: "More community members receiving care" },
      { src: "/1c/WhatsApp Image 2026-12-02 at 8.24.47 AM (1).jpeg", alt: "Medical screening for residents" },
    ],
  },
  {
    tag: "Health",
    title: "Free Medical Outreach",
    location: "Kwamba, Suleja — Niger State",
    year: "2023",
    description:
      "MDRF ran a free blood pressure screening and medical outreach programme in Kwamba, Suleja — providing hundreds of community members with health checks and medical supplies they could not otherwise afford.",
    lead: "/MDRF/IMG-20231021-WA0041.jpg",
    photos: [
      { src: "/MDRF/IMG-20231021-WA0062.jpg", alt: "Blood pressure screening for community members" },
      { src: "/MDRF/IMG-20231021-WA0068.jpg", alt: "MDRF medical team at outreach" },
      { src: "/MDRF/IMG-20231021-WA0074.jpg", alt: "Community members receiving care" },
      { src: "/MDRF/IMG-20231022-WA0002.jpg", alt: "MDRF health outreach session" },
      { src: "/MDRF/IMG-20231022-WA0004.jpg", alt: "Medical check for a beneficiary" },
    ],
  },
  {
    tag: "Drug Awareness",
    title: "Public Enlightenment Campaign Against Drug Abuse",
    location: "Suleja — Niger State",
    year: "2023",
    description:
      "In collaboration with NDLEA, MDRF organised a public enlightenment campaign and seminar against drug abuse — bringing awareness to communities on the dangers of substance misuse and pathways to recovery.",
    lead: "/MDRF/NDLEA 4.jfif",
    photos: [
      { src: "/MDRF/NDLEA 1.jfif", alt: "NDLEA drug awareness campaign opening session" },
      { src: "/MDRF/NDLEA 2.jfif", alt: "Community members at the drug awareness seminar" },
      { src: "/MDRF/NDLEA 3.jfif", alt: "MDRF and NDLEA team at the campaign" },
      { src: "/MDRF/NDLEA 5.jfif", alt: "Participants engaging at the awareness event" },
      { src: "/MDRF/NDLEA 6.jfif", alt: "Enlightenment session in progress" },
      { src: "/MDRF/NDLEA 7.jfif", alt: "Community turnout at the drug abuse campaign" },
      { src: "/MDRF/NDLEA 8.jfif", alt: "NDLEA officials at MDRF seminar" },
      { src: "/MDRF/NDLEA 9.jfif", alt: "Closing of the NDLEA enlightenment programme" },
    ],
  },
  {
    tag: "Empowerment",
    title: "Financial Support to Widows & the Less Privileged",
    location: "Minna — Niger State",
    year: "2022",
    description:
      "MDRF founder personally visited and provided direct financial support to widows and less privileged individuals in their homes — a compassionate hands-on intervention to ease immediate hardship.",
    lead: "/MDRF/MRS JUMAI PIC 1.jpg",
    photos: [
      { src: "/MDRF/IMG-20220122-WA0020.jpg", alt: "MDRF team supporting widows in Minna" },
      { src: "/MDRF/IMG-20220122-WA0026.jpg", alt: "Financial support delivered to beneficiaries" },
      { src: "/MDRF/IDP PIC 1.jpg",           alt: "MDRF outreach for displaced community members" },
      { src: "/MDRF/IDP picture.jpg",          alt: "Community member receiving MDRF support" },
    ],
  },
  {
    tag: "Education",
    title: "Exercise Books Distribution",
    location: "Angwa Rimi Primary School, Kwamba, Suleja — Niger State",
    year: "2023",
    description:
      "MDRF volunteers distributed hundreds of free exercise books and writing materials to less privileged pupils, ensuring no child misses out on learning because they cannot afford basic supplies.",
    lead: "/MDRF/IMG-20231021-WA0049.jpg",
    photos: [
      { src: "/MDRF/IMG-20231021-WA0014.jpg", alt: "Pupils lined up to receive exercise books" },
      { src: "/MDRF/IMG-20231021-WA0016.jpg", alt: "MDRF team distributing materials" },
      { src: "/MDRF/IMG-20231021-WA0026.jpg", alt: "Children with their new books" },
      { src: "/MDRF/IMG-20231021-WA0036.jpg", alt: "More pupils receiving materials" },
      { src: "/MDRF/IMG-20231021-WA0050.jpg", alt: "Group of pupils with books" },
      { src: "/MDRF/IMG-20231021-WA0054.jpg", alt: "Child receiving books from MDRF" },
      { src: "/MDRF/IMG-20231021-WA0064.jpg", alt: "Distribution continues" },
      { src: "/MDRF/IMG-20231021-WA0065.jpg", alt: "Pupils happy with new materials" },
      { src: "/MDRF/IMG-20231021-WA0069.jpg", alt: "School staff and MDRF team" },
    ],
  },
  {
    tag: "Events",
    title: "Foundation Awards & Recognition Ceremony",
    location: "Abuja — FCT",
    year: "2023",
    description:
      "MDRF was formally recognised and presented with an Award of Honour at a ceremony celebrating outstanding contributions to community development and poverty alleviation across Nigeria.",
    lead: "/MDRF/HHH (4).JPG",
    photos: [
      { src: "/MDRF/HHH (2).JPG",             alt: "MDRF founder speaking at the awards event" },
      { src: "/MDRF/HHH (5).JPG",             alt: "MDRF team and partners at the event" },
      { src: "/MDRF/HHH (6).JPG",             alt: "MDRF leadership and dignitaries" },
      { src: "/MDRF/IMG-20231022-WA0002.jpg", alt: "Award presentation ceremony" },
      { src: "/MDRF/IMG-20231022-WA0004.jpg", alt: "Group photo at the awards" },
    ],
  },
] as const;

type ShowcaseProject = typeof showcaseProjects[number];

function ProjectCard({
  project,
  featured = false,
  onPhotoClick,
}: {
  project: ShowcaseProject;
  featured?: boolean;
  onPhotoClick: (src: string, alt: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const visiblePhotos = expanded ? project.photos : project.photos.slice(0, 4);

  return (
    <article
      className={[
        "group overflow-hidden bg-white",
        featured ? "lg:grid lg:grid-cols-[1.1fr_0.9fr]" : "",
      ].join(" ")}
    >
      {/* Lead photo */}
      <div
        className="relative cursor-pointer overflow-hidden"
        style={{ minHeight: featured ? "420px" : "240px" }}
        onClick={() => onPhotoClick(project.lead, project.title)}
      >
        <img
          src={project.lead}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={{ minHeight: "inherit" }}
        />
        {/* Category + year badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {project.tag}
          </span>
          <span className="rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            {project.year}
          </span>
        </div>
        {/* Photo count pill */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-3.5" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          {project.photos.length + 1} photos
        </div>
      </div>

      {/* Content */}
      <div className={["flex flex-col justify-between p-6", featured ? "lg:p-10" : ""].join(" ")}>
        <div>
          {/* Location */}
          <div className="flex items-start gap-2 text-primary">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <p className="text-[12px] font-semibold leading-snug">{project.location}</p>
          </div>

          {/* Title */}
          <h3
            className={[
              "mt-3 font-display font-bold leading-tight text-[#0b1824]",
              featured ? "text-2xl sm:text-3xl" : "text-lg",
            ].join(" ")}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p className="mt-3 text-[14px] leading-[1.75] text-[#4b5563]">
            {project.description}
          </p>

          {/* Photo strip */}
          {project.photos.length > 0 && (
            <div className="mt-5">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9ca3af]">
                Project photos
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {visiblePhotos.map((photo) => (
                  <button
                    key={photo.src}
                    onClick={() => onPhotoClick(photo.src, photo.alt)}
                    className="group/thumb relative aspect-square overflow-hidden rounded bg-[#f3f4f6]"
                    aria-label={`View: ${photo.alt}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover/thumb:bg-black/20" />
                  </button>
                ))}
              </div>
              {project.photos.length > 4 && (
                <button
                  onClick={() => setExpanded((e) => !e)}
                  className="mt-2 text-[12px] font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  {expanded
                    ? "Show fewer photos"
                    : `+ ${project.photos.length - 4} more photos`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectShowcase() {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => setLightbox({ src, alt });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const featured = showcaseProjects[0]!;
  const rest = showcaseProjects.slice(1);

  return (
    <>
      <section
        ref={ref}
        className="bg-[#faf9f7]"
        aria-labelledby="showcase-heading"
      >
        <div className="mx-auto max-w-[1340px] px-6 py-20 sm:px-10 lg:py-28 xl:px-12">

          {/* Header */}
          <div
            className="grid gap-8 border-b border-[#e5e7eb] pb-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20"
            style={inView ? { animation: "revealUp 0.7s ease both" } : { opacity: 0 }}
          >
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                <span className="h-px w-8 bg-primary" aria-hidden="true" />
                Where we have made a difference
              </p>
              <h2
                id="showcase-heading"
                className="mt-5 font-display font-extrabold leading-[1.04] text-[#0b1824]"
                style={{ fontSize: "clamp(2rem, 3.6vw, 3.2rem)" }}
              >
                Our past projects,<br className="hidden sm:block" />
                <span style={{ color: "oklch(0.72 0.12 185)" }}>told through photos.</span>
              </h2>
            </div>
            <div className="flex items-end">
              <p className="text-[16px] leading-[1.85] text-[#4b5563]">
                Every project represents lives touched. From distributing exercise books in primary schools
                to free health outreach, food relief, and women's empowerment — here is the photographic
                evidence of MDRF's work across Niger State, Nasarawa State, and the FCT.
              </p>
            </div>
          </div>

          {/* Featured project — full width */}
          <div
            className="mt-10 overflow-hidden border border-[#e5e7eb]"
            style={inView ? { animation: "revealUp 0.7s 0.1s ease both" } : { opacity: 0 }}
          >
            <ProjectCard
              project={featured}
              featured
              onPhotoClick={openLightbox}
            />
          </div>

          {/* Rest — 2-col grid on md, 3-col on lg */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((project, i) => (
              <div
                key={project.title}
                className="overflow-hidden border border-[#e5e7eb]"
                style={
                  inView
                    ? { animation: `revealUp 0.6s ${0.15 + i * 0.08}s ease both` }
                    : { opacity: 0 }
                }
              >
                <ProjectCard
                  project={project}
                  onPhotoClick={openLightbox}
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[85vh] max-w-full object-contain"
            />
            <p className="mt-3 text-center text-sm text-white/55">{lightbox.alt}</p>
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute -right-3 -top-3 grid size-9 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/25 sm:-right-12 sm:-top-12 sm:size-11"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Our work" title="Empowering the less privileged to learn, earn, and rise above poverty." description={`${org.name}’s work is shaped by a commitment to skills acquisition, education, and entrepreneurship that helps widows, orphans, and vulnerable families build self-sustained lives.`} />

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">

          <div className="max-w-2xl">
            <Eyebrow>Our work</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Empowering communities through<br className="hidden sm:block" /> skills and education.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Lasting change begins with equipped people. Here is a snapshot of our work across Niger State, Nasarawa State, and the FCT — helping widows, orphans, and vulnerable families learn, earn, and rise out of poverty.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {programmes.map((prog) => (
              <article key={prog.number} className="flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm">
                <div className="overflow-hidden">
                  <img src={prog.image} alt={prog.alt} width={1920} height={1280} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-soft px-3 py-1 text-xs font-semibold text-primary">{prog.tag}</span>
                    <span className="font-display text-xs font-bold text-muted-foreground">{prog.number}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy">{prog.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{prog.description}</p>
                  <div className="mt-6 border-t border-border pt-5">
                    <p className="text-xs font-semibold text-muted-foreground">{prog.collaboratorLabel}</p>
                    <p className="mt-1 text-sm font-semibold text-navy">{prog.collaborator}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectShowcase />

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Our global commitment</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Aligned with the Sustainable<br className="hidden sm:block" /> Development Goals.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Our work contributes directly to two United Nations Sustainable Development Goals — the global blueprint for ending poverty and securing a better future for all.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {sdgs.map((goal) => (
              <article key={goal.number} className="flex items-start gap-6 rounded-xl border border-border bg-background p-8 shadow-sm">
                <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-navy font-display text-2xl font-bold text-white">{goal.number}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy">Goal {goal.number}: {goal.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{goal.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnershipBand />
    </>
  );
}

export function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Our approach" title="From identifying need to building lasting self-reliance." description="We believe ending poverty begins with listening, grows through equipping people with real skills and education, and depends on guiding them toward livelihoods that last." />

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1260px] gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Identify the need. Equip the person. Build lasting change.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">Our approach reflects a belief in empowerment over dependence — giving people the tools to sustain themselves.</p>
          </div>
          <div className="space-y-0 border-l-2 border-line-strong">
            {approachSteps.map((step, index) => (
              <article key={step.number} className="relative pb-11 pl-8 last:pb-0 sm:pl-12">
                <span className="absolute -left-[7px] top-1 size-[13px] rounded-full border-2 border-background bg-primary" aria-hidden="true" />
                <p className="font-display text-xs font-bold uppercase tracking-widest text-primary">Step {step.number}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-navy sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{step.text}</p>
                {index === 1 ? (
                  <blockquote className="mt-5 rounded-xl border-l-4 border-primary bg-green-soft px-6 py-5 font-display text-base font-semibold leading-7 text-navy">
                    “Poverty ends not with a handout, but with the skills and knowledge to provide for oneself.”
                  </blockquote>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnershipBand />
    </>
  );
}

export function PartnershipsPage() {
  const [copied, setCopied] = useState(false);

  function copyAccount() {
    navigator.clipboard.writeText("1015590135").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-navy px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[1260px] text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Make a difference</p>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-[60px]">
            Your gift changes lives.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/70">
            Every donation — big or small — goes directly to widows, orphans, and children who need it most.
          </p>
        </div>
      </section>

      {/* ── Donation card ── */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-lg">
          <div className="overflow-hidden rounded-3xl border border-border shadow-xl">

            {/* Top band */}
            <div className="bg-primary px-8 py-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Donate via bank transfer</p>
              <p className="mt-1 text-lg font-semibold">Send your donation directly to our account</p>
            </div>

            {/* Account details */}
            <div className="space-y-6 bg-background px-8 py-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Account Name</p>
                <p className="mt-1 text-lg font-bold text-navy">Michael Dato Relief Foundation</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Bank</p>
                <p className="mt-1 text-lg font-bold text-navy">Zenith Bank</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Account Number</p>
                <div className="mt-1 flex items-center justify-between gap-4 rounded-xl bg-muted px-5 py-4">
                  <span className="font-mono text-2xl font-extrabold tracking-widest text-navy">1015590135</span>
                  <button
                    onClick={copyAccount}
                    aria-label="Copy account number"
                    className="shrink-0 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary/90"
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>
              <p className="text-xs leading-5 text-muted-foreground">
                After transferring, kindly send your name and amount to us on{" "}
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-4">
                  WhatsApp
                </a>{" "}
                so we can acknowledge your gift.
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Confirm on WhatsApp
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-muted"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email us instead
            </a>
          </div>
        </div>
      </section>

      {/* ── Impact strip ── */}
      <section className="bg-surface-warm px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-[1260px]">
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">What your donation funds</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { icon: <BookOpen className="size-6" aria-hidden="true" />, label: "School fees & materials", text: "Keeps orphans and underprivileged children in school." },
              { icon: <Users className="size-6" aria-hidden="true" />, label: "Skills training", text: "Empowers widows with vocational skills to earn a living." },
              { icon: <Sprout className="size-6" aria-hidden="true" />, label: "Relief & outreach", text: "Delivers food, health checks, and essential supplies to communities." },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 rounded-2xl bg-background p-6 shadow-sm">
                <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-xl bg-green-soft text-primary">{item.icon}</span>
                <div>
                  <p className="font-display font-bold text-navy">{item.label}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News & insights" title="Stories of empowerment, education, and lives changed." description={`A place for ${org.name} news, stories, and updates from our work with widows, orphans, and vulnerable communities. We will share articles here when they are available.`} />
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[850px] rounded-2xl border border-border py-14 text-center sm:py-20">
          <span className="mx-auto grid size-14 place-items-center rounded-xl bg-green-soft text-primary"><BookOpen className="size-6" aria-hidden="true" /></span>
          <h2 className="mt-6 font-display text-2xl font-bold text-navy sm:text-3xl">No articles to share just yet.</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">{org.name} has news and stories to publish, you’ll find them here. In the meantime, we welcome a conversation.</p>
          <Button asChild className="mt-7 min-h-11 px-6"><Link to="/contact">Get in touch <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
}

export function ArticlePage() {
  return (
    <>
      <PageHero eyebrow="News & insights" title="No published article here yet." description={`This space is ready for ${org.name} stories and updates when articles are available.`} />
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3 border-y border-border py-5 text-sm text-muted-foreground">
            <span>{org.name}</span><span aria-hidden="true">/</span><span>News & insights</span>
          </div>
          <p className="mt-8 text-base leading-7 text-muted-foreground">No article content has been published for this page. Return to News & Insights to see available updates.</p>
          <Button asChild variant="outline" className="mt-6 min-h-11"><Link to="/news">Back to news <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
}

// ─── Gallery page ─────────────────────────────────────────────────────────────

const galleryItems = [
  // ── Delivery kits — General Hospital Tafa LGA ──
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM.jpeg',     alt: 'MDRF team with hospital staff at General Hospital Tafa LGA',       category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.34 AM.jpeg',     alt: 'MDRF founder with hospital staff during delivery kit distribution', category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM (1).jpeg', alt: 'Delivery kit being handed to a pregnant woman',                    category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM (2).jpeg', alt: 'MDRF volunteer presenting a delivery kit',                         category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.35 AM (3).jpeg', alt: 'Pregnant woman receiving delivery kit from MDRF',                  category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.36 AM (1).jpeg', alt: 'Distribution of delivery kits at the maternity ward',              category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.36 AM.jpeg',     alt: 'MDRF team at the hospital maternity unit',                         category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.37 AM (1).jpeg', alt: 'Another beneficiary receiving her delivery kit',                   category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.37 AM (2).jpeg', alt: 'MDRF team group photo at General Hospital Tafa LGA',               category: 'Health' },
  { src: '/1a/WhatsApp Image 2026-12-02 at 8.23.37 AM.jpeg',     alt: 'MDRF delivery kits programme closing',                             category: 'Health' },
  // ── Medical outreach ──
  { src: '/MDRF/IMG-20230525-WA0055.jpg',   alt: 'MDRF health outreach — medical check for a community member',    category: 'Health' },
  { src: '/MDRF/IMG-20230601-WA0047.jpg',   alt: 'MDRF free health outreach — large turnout in the community',     category: 'Health' },
  { src: '/MDRF/IMG-20230601-WA0048.jpg',   alt: 'Medical team attending to patients at health outreach',          category: 'Health' },
  { src: '/MDRF/IMG-20230601-WA0053.jpg',   alt: 'MDRF health outreach session in progress',                       category: 'Health' },
  { src: '/MDRF/IMG-20230601-WA0054.jpg',   alt: 'MDRF health team serving community members',                     category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0015.jpg',   alt: 'MDRF health outreach — community members receive free services', category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0040.jpg',   alt: 'Food and relief items prepared for distribution',                category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0043.jpg',   alt: 'Community members receiving relief support',                     category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0052.jpg',   alt: 'MDRF team at distribution point',                                category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0054.jpg',   alt: 'Food items stacked for distribution',                            category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0058.jpg',   alt: 'MDRF health outreach — free blood pressure screening',           category: 'Health' },
  { src: '/MDRF/IMG-20240810-WA0067.jpg',   alt: 'MDRF health outreach — blood pressure screening for women',      category: 'Health' },
  { src: '/MDRF/IMG-20240809-WA0010.jpg',   alt: 'Beneficiaries at MDRF outreach',                                 category: 'Health' },
  // ── Exercise books distribution ──
  { src: '/MDRF/IMG-20231021-WA0049.jpg', alt: 'Pupils lined up to receive exercise books',       category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0014.jpg', alt: 'MDRF distributing exercise books to pupils',      category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0016.jpg', alt: 'MDRF team distributing writing materials',        category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0026.jpg', alt: 'Children with their new exercise books',          category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0028.jpg', alt: 'School distribution event',                       category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0036.jpg', alt: 'More pupils receiving materials',                 category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0041.jpg', alt: 'MDRF team at exercise books distribution',        category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0050.jpg', alt: 'Group of pupils with their new books',            category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0052.jpg', alt: 'Individual book presentation to a pupil',         category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0054.jpg', alt: 'Child receiving books from MDRF volunteer',       category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0057.jpg', alt: 'More children receiving exercise books',          category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0062.jpg', alt: 'Pupils lined up for distribution',                category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0064.jpg', alt: 'Distribution continues at the school',            category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0065.jpg', alt: 'Pupils happy with new materials',                 category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0068.jpg', alt: 'MDRF team and school staff',                      category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0069.jpg', alt: 'More pupils at exercise books distribution',      category: 'Education' },
  { src: '/MDRF/IMG-20231021-WA0074.jpg', alt: 'End of distribution at the school',               category: 'Education' },
  { src: '/MDRF/IMG-20231022-WA0002.jpg', alt: 'MDRF education support visit',                    category: 'Education' },
  { src: '/MDRF/IMG-20231022-WA0004.jpg', alt: 'MDRF team supporting education in the community', category: 'Education' },
  { src: '/MDRF/IMG-20231017-WA0019.jpg', alt: 'MDRF education outreach visit',                   category: 'Education' },
  { src: '/MDRF/IMG-20231017-WA0020.jpg', alt: 'MDRF team on education support visit',            category: 'Education' },
  // ── Empowerment ──
  { src: '/MDRF/IMG-20231107-WA0049.jpg', alt: 'Women gathered at MDRF empowerment event',               category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0050.jpg', alt: 'MDRF team at the women empowerment programme',           category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0051.jpg', alt: 'Empowerment session in progress',                        category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0052.jpg', alt: 'MDRF founder speaking at an empowerment event',          category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0053.jpg', alt: 'Participants at MDRF women empowerment programme',       category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0054.jpg', alt: 'MDRF team with women empowerment participants',          category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0055.jpg', alt: 'Women engaged in MDRF empowerment programme',            category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0056.jpg', alt: 'MDRF empowerment event in progress',                     category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0057.jpg', alt: 'Participants learning at MDRF programme',                category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0058.jpg', alt: 'MDRF women empowerment programme',                       category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0059.jpg', alt: 'MDRF empowerment event attendees',                       category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0060.jpg', alt: 'Women empowerment session at MDRF',                      category: 'Empowerment' },
  { src: '/MDRF/IMG-20231107-WA0061.jpg', alt: 'MDRF empowerment programme closing',                     category: 'Empowerment' },
  { src: '/women.jpg',                    alt: 'MDRF team on a community empowerment visit',              category: 'Empowerment' },
  { src: '/MDRF/IMG-20220122-WA0020.jpg', alt: 'MDRF team supporting widows in Minna',                   category: 'Empowerment' },
  { src: '/MDRF/IMG-20220122-WA0026.jpg', alt: 'Financial support delivered to beneficiaries',           category: 'Empowerment' },
  { src: '/MDRF/MRS JUMAI PIC 1.jpg',    alt: 'MDRF founder presenting support to a widow',              category: 'Empowerment' },
  { src: '/MDRF/IMG-20190417-WA0010.jpg', alt: 'MDRF tuition fee support — early outreach',              category: 'Empowerment' },
  // ── Foundation events ──
  { src: '/HHH (2).JPG',   alt: 'MDRF founder speaking at a foundation event',                       category: 'Events' },
  { src: '/HHH (4).JPG',   alt: 'MDRF founder Helen Kande Umar receiving Award of Honour',           category: 'Events' },
  { src: '/HHH (5).JPG',   alt: 'MDRF team and partners at a programme event',                       category: 'Events' },
  { src: '/HHH (6).JPG',   alt: 'MDRF leadership and stakeholders at an official engagement',        category: 'Events' },
  { src: '/New hero.jpg',   alt: 'MDRF team with children at a foundation event',                    category: 'Events' },
  { src: '/About.jpg',      alt: 'MDRF founder and team member at an organisational event',          category: 'Events' },
  { src: '/IDP PIC 1.jpg',  alt: 'MDRF community outreach for displaced persons',                    category: 'Events' },
  { src: '/IDP picture.jpg',alt: 'Community member supported through MDRF relief',                   category: 'Events' },
  // ── Gangaru Minna outreach ──
  { src: '/MDRF/20260114-113013.png',                             alt: 'MDRF outreach at Gangaru, Minna',                  category: 'Outreach' },
  { src: '/MDRF/20260114-113155.png',                             alt: 'MDRF team at Gangaru, Minna outreach',             category: 'Outreach' },
  { src: '/MDRF/20260114-113407.png',                             alt: 'Medical outreach at Gangaru community',            category: 'Outreach' },
  { src: '/MDRF/20260114-113513.png',                             alt: 'MDRF community outreach at Gangaru, Minna',        category: 'Outreach' },
  { src: '/1b/WhatsApp Image 2026-12-02 at 8.24.43 AM.jpeg',     alt: 'Medical outreach in progress at Gangaru',          category: 'Outreach' },
  { src: '/1b/WhatsApp Image 2026-12-02 at 8.24.44 AM (1).jpeg', alt: 'Free health check for community at Gangaru',       category: 'Outreach' },
  { src: '/1b/WhatsApp Image 2026-12-02 at 8.24.45 AM (1).jpeg', alt: 'MDRF health team at Gangaru outreach',             category: 'Outreach' },
  { src: '/1b/WhatsApp Image 2026-12-02 at 8.24.45 AM (2).jpeg', alt: 'Community members served at Gangaru',              category: 'Outreach' },
  { src: '/1b/WhatsApp Image 2026-12-02 at 8.24.45 AM.jpeg',     alt: 'MDRF outreach at Gangaru, Minna',                  category: 'Outreach' },
  { src: '/1c/WhatsApp Image 2026-12-02 at 8.24.46 AM (1).jpeg', alt: 'Medical screening for residents at Gangaru',       category: 'Outreach' },
  { src: '/1c/WhatsApp Image 2026-12-02 at 8.24.46 AM (2).jpeg', alt: 'MDRF team serving the Gangaru community',          category: 'Outreach' },
  { src: '/1c/WhatsApp Image 2026-12-02 at 8.24.46 AM.jpeg',     alt: 'Free outreach at Gangaru, Niger State',            category: 'Outreach' },
  { src: '/1c/WhatsApp Image 2026-12-02 at 8.24.47 AM (1).jpeg', alt: 'More community members at Gangaru outreach',       category: 'Outreach' },
  { src: '/1c/WhatsApp Image 2026-12-02 at 8.24.47 AM (2).jpeg', alt: 'MDRF community health outreach at Gangaru',        category: 'Outreach' },
  { src: '/1c/WhatsApp Image 2026-12-02 at 8.24.47 AM.jpeg',     alt: 'MDRF outreach team at Gangaru, Minna',             category: 'Outreach' },
] as const;

const galleryCategories = ["All", "Health", "Education", "Empowerment", "Events", "Outreach"] as const;
type GalleryCategory = typeof galleryCategories[number];

export function GalleryPage() {
  const [active, setActive] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { ref, inView } = useInView({ threshold: 0.05 });

  const filtered = active === "All"
    ? galleryItems
    : galleryItems.filter((i) => i.category === active);

  // Keyboard navigation in lightbox
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "ArrowRight") setLightbox((p) => p !== null ? Math.min(p + 1, filtered.length - 1) : null);
      if (e.key === "ArrowLeft")  setLightbox((p) => p !== null ? Math.max(p - 1, 0) : null);
      if (e.key === "Escape")     setLightbox(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox, filtered.length]);

  return (
    <>
      {/* Page hero */}
      <section className="bg-[#0b1824] px-6 py-20 text-white sm:px-10 lg:py-28 xl:px-12">
        <div className="mx-auto max-w-[1340px]">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Our gallery
          </p>
          <h1
            className="mt-5 font-display font-extrabold leading-[1.04] text-white"
            style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)" }}
          >
            Moments of service,<br className="hidden sm:block" />
            <span style={{ color: "oklch(0.72 0.12 185)" }}>captured in the field.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.8] text-white/60">
            A visual record of MDRF's work across Nigeria — community health outreach, empowerment
            programmes, education support, foundation events, and the people at the heart of our mission.
          </p>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="bg-[#faf9f7] px-6 py-14 sm:px-10 xl:px-12">
        <div className="mx-auto max-w-[1340px]">

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 border-b border-[#e5e7eb] pb-8" role="tablist" aria-label="Filter gallery by category">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={[
                  "rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-200",
                  active === cat
                    ? "bg-[#0b1824] text-white"
                    : "bg-white border border-[#e5e7eb] text-[#374151] hover:border-primary hover:text-primary",
                ].join(" ")}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <div
            ref={ref}
            className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4"
          >
            {filtered.map((item, i) => (
              <div
                key={item.src}
                className="mb-4 cursor-pointer overflow-hidden break-inside-avoid"
                style={
                  inView
                    ? { animation: `revealUp 0.5s ${Math.min(i * 0.04, 0.4)}s ease both` }
                    : { opacity: 0 }
                }
                onClick={() => setLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`View: ${item.alt}`}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setLightbox(i); }}
              >
                <div className="group relative overflow-hidden bg-[#e5e7eb]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="p-4">
                      <span className="inline-block rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-h-[90vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightbox]?.src}
              alt={filtered[lightbox]?.alt}
              className="max-h-[85vh] max-w-full object-contain"
            />
            <p className="mt-3 text-center text-sm text-white/60">{filtered[lightbox]?.alt}</p>

            {/* Prev */}
            {lightbox > 0 && (
              <button
                onClick={() => setLightbox((p) => p !== null ? p - 1 : null)}
                aria-label="Previous image"
                className="absolute -left-14 top-1/2 -translate-y-1/2 grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
            )}
            {/* Next */}
            {lightbox < filtered.length - 1 && (
              <button
                onClick={() => setLightbox((p) => p !== null ? p + 1 : null)}
                aria-label="Next image"
                className="absolute -right-14 top-1/2 -translate-y-1/2 grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            )}
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute -right-14 -top-14 grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s connect. Let’s collaborate. Let’s create impact." description="Have a question about our work, interested in supporting our programmes, or looking to collaborate? We would love to hear from you." />

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <div className="max-w-sm">
                <Eyebrow>Reach {org.name}</Eyebrow>
                <h2 className="mt-5 font-display text-2xl font-bold text-navy sm:text-3xl">We’d be glad to hear from you.</h2>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">Choose the way that works best for you. Our team can be reached directly by phone, email, and WhatsApp.</p>
              </div>
              <div className="mt-10 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-soft text-primary"><Phone className="size-5" aria-hidden="true" /></span>
                  <div><h3 className="font-display text-sm font-semibold text-navy">Phone / WhatsApp</h3><a className="mt-0.5 inline-block text-sm text-muted-foreground hover:text-primary" href={`tel:${contact.phone}`}>{contact.phone}</a></div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-soft text-primary"><Mail className="size-5" aria-hidden="true" /></span>
                  <div><h3 className="font-display text-sm font-semibold text-navy">Email</h3><a className="mt-0.5 inline-block break-all text-sm text-muted-foreground hover:text-primary" href={`mailto:${contact.email}`}>{contact.email}</a></div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-soft text-primary"><MapPin className="size-5" aria-hidden="true" /></span>
                  <div><h3 className="font-display text-sm font-semibold text-navy">Address</h3><p className="mt-0.5 max-w-xs text-sm leading-6 text-muted-foreground">{contact.address}</p></div>
                </div>
                <Button asChild className="min-h-11 px-6">
                  <a href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" /></a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-background p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-navy">Send an inquiry</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Fill in the form below and we’ll get back to you as soon as possible.</p>
              <div className="mt-8"><ContactForm /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PageContent({ children }: { children: ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}

// ─── Board of Trustees ────────────────────────────────────────────────────────

const boardMembers = [
  {
    name: "Helen Kande Umar",
    role: "President / CEO",
    image: "/board_trustee_individual_portraits/01_Helen_Kande_Umar.png",
    bio: "Helen Kande Umar is the founder and driving force behind MDRF. With a deep personal commitment to lifting the less privileged out of poverty, she established the Foundation in 2017 and has led it through every stage of growth — from its first community outreach to its expanding national programmes.",
  },
  {
    name: "Bishop Gopep S. Luke",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/02_Bishop_Gopep_S_Luke.png",
    bio: "Bishop Gopep S. Luke brings decades of community leadership and pastoral experience to the Board. His counsel grounds the Foundation's work in compassion, integrity, and service.",
  },
  {
    name: "Rev. Fr. Thaddeus B. Umaru",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/03_Rev_Fr_Thaddeus_B_Umaru.jpg",
    bio: "Rev. Fr. Thaddeus B. Umaru is a trusted community figure whose ministry among the vulnerable aligns closely with MDRF's mission to empower orphans, widows, and marginalised families.",
  },
  {
    name: "Rev. Fr. Efeturu Ojokaminior",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/04_Rev_Fr_Efeturu_Ojokaminior.png",
    bio: "Rev. Fr. Efeturu Ojokaminior contributes strategic and pastoral insight to the Board, ensuring the Foundation maintains its focus on those most in need of support.",
  },
  {
    name: "Mrs. Nkiruka Umaru",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/05_Mrs_Nkiruka_Umaru.png",
    bio: "Mrs. Nkiruka Umaru brings professional experience and a passion for women's empowerment that strengthens MDRF's programmes for widows and female beneficiaries across Nigeria.",
  },
  {
    name: "Olawale J. Salako",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/06_Olawale_J_Salako.png",
    bio: "Olawale J. Salako provides governance and financial oversight to the Board, helping the Foundation operate with transparency, accountability, and full regulatory compliance.",
  },
  {
    name: "Hajiya Hadiza Umar",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/07_Hajiya_Hadiza_Umar.png",
    bio: "Hajiya Hadiza Umar brings cultural breadth and community trust to the Board, ensuring MDRF's reach extends across diverse communities and demographics in Northern Nigeria.",
  },
  {
    name: "Habib Mohammad",
    role: "Trustee",
    image: "/board_trustee_individual_portraits/08_Habib_Mohammad.png",
    bio: "Habib Mohammad supports the Foundation with strategic counsel and stakeholder engagement, helping MDRF build partnerships that extend its impact on the ground.",
  },
] as const;

export function BoardOfTrusteesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Board of Trustees"
        title="The people who guide and govern our mission."
        description="MDRF's Board of Trustees provides the leadership, accountability, and strategic direction that keeps the Foundation focused on the people it serves."
      />

      {/* ── Intro statement ── */}
      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1260px]">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Governance</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[44px]">
              Guided by integrity,<br className="hidden sm:block" /> driven by compassion.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Our Board of Trustees brings together faith leaders, professionals, and community advocates united by one goal: ensuring that every programme MDRF runs reaches those who need it most and delivers lasting, measurable change.
            </p>
          </div>
        </div>
      </section>

      {/* ── Members grid ── */}
      <section className="bg-surface-warm px-5 pb-20 pt-4 sm:px-8 lg:pb-28">
        <div className="mx-auto max-w-[1260px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {boardMembers.map((member) => (
              <article
                key={member.name}
                className="group flex flex-col overflow-hidden rounded-2xl bg-background shadow-sm ring-1 ring-border transition-shadow duration-300 hover:shadow-md"
              >
                {/* Portrait */}
                <div className="overflow-hidden bg-muted">
                  <img
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    width={600}
                    height={600}
                    loading="lazy"
                    className="aspect-square w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-display text-[17px] font-bold leading-snug text-navy">
                    {member.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[13.5px] leading-6 text-muted-foreground">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <PartnershipBand />
    </>
  );
}