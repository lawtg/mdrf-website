import { useState, useEffect, useCallback, useRef, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessagesSquare,
  Phone,
  Send,
  ShieldCheck,
  Sprout,
  Users,
  X,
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
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid min-h-[76px] w-full max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:flex sm:justify-between sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-3">
          <BrandLogo />
          <span className="hidden min-w-0 max-w-[185px] font-display text-xs font-bold leading-snug text-navy sm:block">
            {org.fullName}
          </span>
        </div>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap text-[13px] font-semibold text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="sm" className="ml-1 min-h-10 px-4">
            <Link to="/partnerships">Partner with us <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </nav>
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="hidden min-h-10 px-3 sm:inline-flex">
            <Link to="/partnerships">Partner with us</Link>
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border bg-background px-5 py-3 lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="border-b border-border py-3 text-sm font-semibold text-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-4 min-h-11">
              <Link to="/partnerships" onClick={() => setMenuOpen(false)}>Partner with us <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </nav>
      ) : null}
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
          <Button asChild className="min-h-12 bg-white px-6 text-sm font-semibold text-navy hover:bg-white/90">
            <Link to="/partnerships">Partner with {org.name} <ArrowRight aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="outline" className="min-h-12 border-white/50 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white">
            <Link to="/contact">Talk to our team</Link>
          </Button>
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

// ─── Hero slideshow data ──────────────────────────────────────────────────────
const heroSlides = [
  {
    src: "/hero11.jpg",
    alt: "A mother holds her children close — families MDRF exists to support",
    position: "object-center",
  },
  {
    src: "/hero12.jpg",
    alt: "A resilient woman in her community — MDRF empowers widows to earn and thrive",
    position: "object-[60%_center]",
  },
  {
    src: "/hero13.jpg",
    alt: "A community member who deserves a path out of poverty — MDRF's mission in every face",
    position: "object-[60%_center]",
  },
] as const;

const SLIDE_INTERVAL = 5000; // ms

function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    if (animating) return;
    setAnimating(true);
    setPrev(current);
    setCurrent(index);
    setTimeout(() => {
      setPrev(null);
      setAnimating(false);
    }, 900);
  }, [animating, current]);

  const next = useCallback(() => {
    goTo((current + 1) % heroSlides.length);
  }, [current, goTo]);

  const previous = useCallback(() => {
    goTo((current - 1 + heroSlides.length) % heroSlides.length);
  }, [current, goTo]);

  // Auto-advance
  useEffect(() => {
    timerRef.current = setInterval(next, SLIDE_INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next]);

  // Pause on hover
  const pause = () => { if (timerRef.current) clearInterval(timerRef.current); };
  const resume = () => { timerRef.current = setInterval(next, SLIDE_INTERVAL); };

  return (
    <section
      className="site-hero relative isolate flex min-h-[88vh] items-center overflow-hidden bg-black text-white"
      onMouseEnter={pause}
      onMouseLeave={resume}
      aria-roledescription="carousel"
      aria-label="MDRF hero slideshow"
    >
      {/* ── Slide images ── */}
      {heroSlides.map((slide, i) => {
        const isActive = i === current;
        const isPrev  = i === prev;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={[
              "absolute inset-0 -z-20 transition-opacity duration-[900ms] ease-in-out",
              isActive ? "opacity-100" : isPrev ? "opacity-0" : "opacity-0",
            ].join(" ")}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={1920}
              height={1080}
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? "eager" : "lazy"}
              className={[
                "h-full w-full object-cover",
                slide.position,
                /* Ken Burns zoom — active slide slowly scales up */
                isActive
                  ? "scale-[1.06] transition-transform duration-[6000ms] ease-linear"
                  : "scale-100 transition-transform duration-[900ms]",
              ].join(" ")}
            />
          </div>
        );
      })}

      {/* ── Gradient overlay — dark left for text legibility ── */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-black/10"
        aria-hidden="true"
      />
      {/* Extra bottom vignette for dots contrast */}
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-black/60 to-transparent"
        aria-hidden="true"
      />

      {/* ── Hero copy (static — only background changes) ── */}
      <div className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16">
        <div className="max-w-[520px]">
          <p className="animate-[fadeSlideUp_0.6s_ease_forwards] text-xs font-bold uppercase tracking-[0.2em] text-white/60 opacity-0">
            {heroCopy.eyebrow}
          </p>
          <h1 className="mt-4 animate-[fadeSlideUp_0.7s_0.12s_ease_forwards] font-display text-5xl font-extrabold leading-[1.1] opacity-0 sm:text-6xl lg:text-[68px]">
            {heroCopy.headline[0]}<br />
            <span className="text-primary">{heroCopy.headline[1]}</span>
          </h1>
          <p className="mt-5 animate-[fadeSlideUp_0.7s_0.24s_ease_forwards] max-w-sm text-[15px] leading-7 text-white/70 opacity-0">
            {heroCopy.subtext}
          </p>
          <div className="mt-8 animate-[fadeSlideUp_0.7s_0.36s_ease_forwards] flex flex-wrap gap-3 opacity-0">
            <Button asChild className="min-h-11 gap-2 px-6 text-sm font-semibold">
              <Link to={heroCopy.primaryCta.to}>{heroCopy.primaryCta.label} <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="outline" className="min-h-11 border-white/30 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white">
              <Link to={heroCopy.secondaryCta.to}>{heroCopy.secondaryCta.label} <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </div>

      {/* ── Prev / Next arrow buttons ── */}
      <button
        onClick={previous}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 grid size-10 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/60 sm:left-6 sm:size-12"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 grid size-10 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/60 sm:right-6 sm:size-12"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      {/* ── Dot indicators ── */}
      <div
        role="tablist"
        aria-label="Slide indicators"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
      >
        {heroSlides.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className={[
              "rounded-full transition-all duration-300",
              i === current
                ? "h-2.5 w-8 bg-primary"
                : "h-2.5 w-2.5 bg-white/40 hover:bg-white/70",
            ].join(" ")}
          />
        ))}
      </div>

      {/* ── Slide counter (top-right) ── */}
      <div className="absolute right-6 top-6 z-20 hidden rounded-full bg-black/30 px-3 py-1 text-xs font-bold tabular-nums text-white/60 backdrop-blur-sm sm:block" aria-hidden="true">
        {String(current + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
      </div>

      {/* ── Scroll hint ── */}
      <a href="#welcome" aria-label="Scroll to welcome section" className="absolute bottom-6 right-8 hidden animate-[fadeSlideUp_0.7s_0.5s_ease_forwards] items-center gap-2 text-xs font-semibold text-white/40 opacity-0 sm:flex">
        Scroll <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <HeroSlideshow />

      <section id="welcome" className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1260px]">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

            {/* Left — image */}
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/About.jpg"
                alt={`MDRF founder and team member at an organisational event`}
                width={1920}
                height={1280}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Right — mission copy + stats */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{aboutSection.eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                {aboutSection.headline[0]}<br className="hidden sm:block" />{aboutSection.headline[1]}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
                {aboutSection.body}
              </p>

              {/* Bullet points */}
              <ul className="mt-5 space-y-2">
                {aboutSection.bullets.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] font-medium text-foreground">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          {/* Intro — tighter gap to cards */}
          <div className="max-w-2xl">
            <Eyebrow>What guides us</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Four commitments.<br className="hidden sm:block" /> One mission to end poverty.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The principles that shape how we serve vulnerable people and build lasting change.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="flex flex-col gap-5 rounded-xl border border-border bg-background p-6 shadow-sm">
                {/* Icon container */}
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-lg bg-green-soft text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-bold text-primary/60">{number}</span>
                </div>
                {/* Text */}
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-5 py-20 text-navy-foreground sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-20">
          <div><Eyebrow light>Our guiding principle</Eyebrow><h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">Empowerment, not dependence.</h2></div>
          <div className="border-l-2 border-primary pl-6 sm:pl-10">
            <p className="font-display text-2xl font-semibold leading-snug text-navy-foreground sm:text-3xl lg:text-4xl">“Poverty ends not with a handout, but with the skills and knowledge to provide for oneself.”</p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-navy-foreground/75 sm:text-base">We don’t just offer relief — we equip people to sustain themselves. A skill learned is a livelihood earned. A child kept in school is a future secured. That is how poverty is broken, one person and one family at a time.</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">

          {/* Intro — tighter gap, controlled heading break */}
          <div className="max-w-2xl">
            <Eyebrow>How we create impact</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              From identifying need<br className="hidden sm:block" /> to building lasting livelihoods.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              A hands-on process that begins with listening, equips people with real skills, and looks beyond immediate relief to lasting self-reliance.
            </p>
          </div>

          {/* Timeline */}
          <div className="mt-10 grid gap-0 md:grid-cols-2 lg:grid-cols-5">
            {approachSteps.map((step, i) => (
              <article
                key={step.number}
                className={`relative pb-9 pl-6 last:pb-0 md:odd:pr-5
                  lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-7
                  border-l-2 lg:border-l-0 lg:border-t-2
                  ${i === 0
                    ? "border-primary lg:border-primary"
                    : "border-line-strong lg:border-line-strong"
                  }`}
              >
                {/* Dot — larger and more visible */}
                <span
                  className={`absolute -left-[7px] top-0 size-[13px] rounded-full border-2 border-background lg:-top-[7px] lg:left-0
                    ${i === 0 ? "bg-primary" : "bg-line-strong"}`}
                  aria-hidden="true"
                />
                {/* Number */}
                <span className={`font-display text-xs font-bold tracking-widest ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>
                  {step.number}
                </span>
                {/* Step card — first step highlighted */}
                <div className={`mt-3 rounded-lg p-4 ${i === 0 ? "bg-green-soft" : ""}`}>
                  <h3 className="font-display text-base font-semibold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
                </div>
              </article>
            ))}
          </div>


        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">

          {/* Intro */}
          <div className="max-w-2xl">
            <Eyebrow>Our work</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Empowering communities through<br className="hidden sm:block" /> skills and education.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Lasting change begins with equipped people. Here is a snapshot of our work across Niger State, Nasarawa State, and the FCT — helping widows, orphans, and vulnerable families learn, earn, and rise out of poverty.
            </p>
          </div>

          {/* Programme cards — driven from org.config.ts */}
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

          <div className="mt-10">
            <Button asChild variant="outline" className="min-h-11 border-navy/30 px-6 text-sm font-semibold text-navy hover:bg-navy hover:text-white">
              <Link to="/work">See all our work <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </Button>
          </div>

        </div>
      </section>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">

          {/* Intro — heading orphan fixed, label removed */}
          <div className="max-w-2xl">
            <Eyebrow>Our world</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Real people. Real change.<br className="hidden sm:block" /> In every community we reach.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              These are the faces behind our mission — widows learning a trade, children staying in school, and families building a future beyond poverty. Every image reflects the work {org.name} is part of.
            </p>
          </div>

          {/* Grid — 4 images, consistent sizing, no cut-off */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {/* Large featured image — spans 2 cols and 2 rows */}
            <div className="col-span-2 row-span-2 overflow-hidden rounded-xl sm:col-span-2 sm:row-span-2">
              <img
                src="/HHH (2).JPG"
                alt="MDRF founder speaking at a women's empowerment event"
                width={1920} height={1280} loading="lazy"
                className="h-full w-full object-cover object-center"
                style={{ minHeight: "320px" }}
              />
            </div>
            {/* Three smaller images */}
            <div className="overflow-hidden rounded-xl">
              <img src="/young people.jpg" alt="Young women joyfully embracing — hope from MDRF" width={1920} height={1280} loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
            </div>
            <div className="overflow-hidden rounded-xl">
              <img src="/women.jpg" alt="MDRF team on a community empowerment visit" width={1920} height={1280} loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
            </div>
            <div className="col-span-2 overflow-hidden rounded-xl sm:col-span-2">
              <img src="/HHH (4).JPG" alt="MDRF founder Helen Kande Umar receiving an Award of Honour" width={1920} height={1280} loading="lazy" className="aspect-[16/7] w-full object-cover object-center" />
            </div>
          </div>

        </div>
      </section>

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
        <div className="overflow-hidden rounded-2xl">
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

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Where we have made a difference</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Past projects and outreach.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              From distributing exercise books to sponsoring vocational training, here are some of the ways {org.name} has reached less privileged communities across Niger State, Nasarawa State, and the FCT.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pastProjects.map((project) => (
              <article key={project.title + project.location} className="flex flex-col rounded-xl border border-border bg-background p-6 shadow-sm">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-green-soft text-primary"><MapPin className="size-4" aria-hidden="true" /></span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">{project.title}</h3>
                <p className="mt-1 text-xs font-semibold text-primary">{project.location}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
  return (
    <>
      <PageHero eyebrow="Partnerships" title="Ending poverty goes further when we work together." description={`Ending poverty is a shared responsibility. ${org.name} welcomes conversations and collaborations with people and institutions who share our commitment to empowering the less privileged.`} />

      <SplitImageSection eyebrow="Why partnership matters" title="Shared purpose. Lasting impact." image={heroImage} alt="A community group at an MDRF outreach programme">
        <p>Ending poverty takes more than a single organisation. It takes community knowledge, institutional support, and shared commitment to reach the people who need it most.</p>
        <p>We welcome opportunities to work with development organisations, public institutions, community leaders, and individuals who share our belief that every person deserves a way out of poverty.</p>
        <p>Partnerships described here are opportunities for future collaboration, not a claim of existing formal partnerships.</p>
      </SplitImageSection>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Who we work with</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Different partners,<br className="hidden sm:block" /> shared responsibility.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">We welcome conversations with people and organizations interested in empowering widows, orphans, and less privileged communities across Nigeria.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {audiences.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-xl border border-border bg-background shadow-sm">
                <img src={item.image} alt={item.alt} loading="lazy" width={1920} height={1280} className="aspect-[4/3] w-full object-cover" />
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Let’s explore what we<br className="hidden sm:block" /> can do together.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Tell us how you'd like to help. We welcome partnership inquiries and conversations about empowering the less privileged together.</p>
          </div>
          <div className="mt-10 max-w-3xl"><ContactForm /></div>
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