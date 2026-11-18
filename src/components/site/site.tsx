import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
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
  aboutPage,
} from "@/org.config";
import partnershipImage from "@/assets/community-partnership.jpg";
import youthImage from "@/assets/youth-dialogue.jpg";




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
              {org.name} is committed to building conscious communities, promoting open governance, strengthening democracy, and advancing sustainable development through dialogue, collaboration, and systemic solutions.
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
    <section className="relative overflow-hidden px-5 py-20 text-white sm:px-8 lg:py-28" style={{ background: "linear-gradient(135deg, oklch(0.32 0.13 260) 0%, oklch(0.38 0.15 200) 50%, oklch(0.42 0.16 155) 100%)" }}>
      <div className="relative mx-auto grid max-w-[1260px] items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Collective action</p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[48px]">
            Together, we can build<br className="hidden sm:block" /> communities that move forward.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
            Sustainable development requires shared vision, collective responsibility, and meaningful partnerships. Let’s talk about what we can work toward together.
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

export function HomePage() {
  return (
    <>
      <section className="site-hero relative isolate flex min-h-[88vh] items-center overflow-hidden bg-black text-white">
        {/* Hero image — subject anchored to the right third */}
        <img src="/hero3.jpg" alt={`Community member at a ${org.name} gathering`} width={1920} height={1280} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-[80%_center]" />
        {/* Black covers ~30% of the left, then blends smoothly into the image */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black from-[30%] to-transparent" aria-hidden="true" />

        <div className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16">
          <div className="max-w-[520px]">

            {/* Eyebrow */}
            <p className="animate-[fadeSlideUp_0.6s_ease_forwards] text-xs font-bold uppercase tracking-[0.2em] text-white/60 opacity-0">
              {heroCopy.eyebrow}
            </p>

            {/* Headline */}
            <h1 className="mt-4 animate-[fadeSlideUp_0.7s_0.12s_ease_forwards] font-display text-5xl font-extrabold leading-[1.1] opacity-0 sm:text-6xl lg:text-[68px]">
              {heroCopy.headline[0]}<br />
              <span className="text-primary">{heroCopy.headline[1]}</span>
            </h1>

            {/* Subtext */}
            <p className="mt-5 animate-[fadeSlideUp_0.7s_0.24s_ease_forwards] max-w-sm text-[15px] leading-7 text-white/70 opacity-0">
              {heroCopy.subtext}
            </p>

            {/* CTAs */}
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

        <a href="#welcome" aria-label="Scroll to welcome section" className="absolute bottom-7 right-8 hidden animate-[fadeSlideUp_0.7s_0.5s_ease_forwards] items-center gap-2 text-xs font-semibold text-white/40 opacity-0 sm:flex">
          Scroll <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      <section id="welcome" className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1260px]">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

            {/* Left — image */}
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/hero1.jpg"
                alt={`Community members engaged in dialogue at a ${org.name} gathering`}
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
              Four commitments.<br className="hidden sm:block" /> One shared future.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The principles that shape how we think about community, institutions, and lasting progress.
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
          <div><Eyebrow light>Our guiding principle</Eyebrow><h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">Systemic correction, not confrontation.</h2></div>
          <div className="border-l-2 border-primary pl-6 sm:pl-10">
            <p className="font-display text-2xl font-semibold leading-snug text-navy-foreground sm:text-3xl lg:text-4xl">“Whatever dialogue could not achieve, certainly force cannot do.”</p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-navy-foreground/75 sm:text-base">Lasting solutions come from understanding problems, engaging stakeholders, and correcting the systems that sustain them. Dialogue creates understanding. Understanding builds cooperation. Cooperation makes sustainable development possible.</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">

          {/* Intro — tighter gap, controlled heading break */}
          <div className="max-w-2xl">
            <Eyebrow>How we create impact</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              From understanding problems<br className="hidden sm:block" /> to building lasting solutions.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              A considered, collaborative process that begins with listening and looks beyond immediate challenges.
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
              Advancing democracy through<br className="hidden sm:block" /> civic education.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Credible elections begin with informed citizens, active participation, and transparent processes. Here is a snapshot of our recent democratic engagement work in Osun State.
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
              People and perspectives,<br className="hidden sm:block" /> in conversation.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              These are real people, real communities, and real conversations. Every image reflects the work {org.name} is part of — dialogue, participation, and collective action.
            </p>
          </div>

          {/* Grid — 4 images, consistent sizing, no cut-off */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {/* Large featured image — spans 2 cols and 2 rows */}
            <div className="col-span-2 row-span-2 overflow-hidden rounded-xl sm:col-span-2 sm:row-span-2">
              <img
                src="/hero1.jpg"
                alt="Community members engaged in open dialogue"
                width={1920} height={1280} loading="lazy"
                className="h-full w-full object-cover object-center"
                style={{ minHeight: "320px" }}
              />
            </div>
            {/* Three smaller images */}
            <div className="overflow-hidden rounded-xl">
              <img src={youthImage} alt="Young people developing ideas together" width={1920} height={1280} loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
            </div>
            <div className="overflow-hidden rounded-xl">
              <img src={partnershipImage} alt="Community stakeholders exchanging views" width={1920} height={1280} loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
            </div>
            <div className="col-span-2 overflow-hidden rounded-xl sm:col-span-2">
              <img src="/hero2.jpg" alt="Local partners in thoughtful discussion" width={1920} height={1280} loading="lazy" className="aspect-[16/7] w-full object-cover object-center" />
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
      <PageHero eyebrow="About us" title="A foundation for conscious communities and lasting development." description={`${org.fullName} (${org.name}) is a non-governmental organization established as a hub for community consciousness, sustainable development, and strategic partnerships.`} />

      <SplitImageSection eyebrow="Our story" title="Progress begins with understanding." image="/hero1.jpg" alt="Community members talking together in a thoughtful exchange">
        <p>{org.name} was established to bring people and ideas together around the issues that shape community life. We believe meaningful progress grows from informed citizens, responsive institutions, and constructive engagement.</p>
        <p>Rather than treating complex challenges as isolated problems, we look toward collaboration and the systems that shape people’s lives. Our work is grounded in dialogue, participation, and a shared commitment to sustainable development.</p>
      </SplitImageSection>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Our purpose</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              A clear purpose, guided by<br className="hidden sm:block" /> people and possibility.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Our work centres on community consciousness, open governance, democratic values, partnership, and sustainable development.</p>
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
      <PageHero eyebrow="Our work" title="Working toward a more informed, engaged, and sustainable future." description={`${org.name}’s work is shaped by a commitment to democratic participation, civic education, open governance, and sustainable community development.`} />

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">

          <div className="max-w-2xl">
            <Eyebrow>Our work</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[46px]">
              Advancing democracy through<br className="hidden sm:block" /> civic education.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Credible elections begin with informed citizens, active participation, and transparent processes. Here is a snapshot of our recent democratic engagement work in Osun State.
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

      <PartnershipBand />
    </>
  );
}

export function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Our approach" title="From understanding problems to building lasting solutions." description="We believe sustainable development begins with listening, grows through constructive dialogue, and depends on partnerships that address root causes." />

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1260px] gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Listen first. Work together. Look for lasting change.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">Our approach reflects a belief in systemic correction rather than confrontation.</p>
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
                    “Whatever dialogue could not achieve, certainly force cannot do.”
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
      <PageHero eyebrow="Partnerships" title="Good work moves further when we move together." description={`Sustainable development is a shared responsibility. ${org.name} welcomes conversations and collaborations with people and institutions who share our values.`} />

      <SplitImageSection eyebrow="Why partnership matters" title="Shared purpose. Thoughtful collaboration." image={heroImage} alt="A community group listening and working through ideas together">
        <p>Complex community challenges call for more than a single perspective. Thoughtful collaboration can bring community knowledge, institutional experience, and shared responsibility into the same conversation.</p>
        <p>We welcome opportunities to explore common ground with young people, community stakeholders, development organizations, public institutions, and individuals who share our values.</p>
        <p>Partnerships described here are opportunities for future collaboration, not a claim of existing formal partnerships.</p>
      </SplitImageSection>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="max-w-2xl">
            <Eyebrow>Who we work with</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Different perspectives,<br className="hidden sm:block" /> shared responsibility.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">We welcome conversations with people and organizations interested in inclusive, constructive, and sustainable development.</p>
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
            <p className="mt-4 text-base leading-7 text-muted-foreground">Tell us what you are interested in. We welcome partnership inquiries and conversations about shared development objectives.</p>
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
      <PageHero eyebrow="News & insights" title="Conversations, ideas, and perspectives that move communities forward." description={`A place for ${org.name} news, insights, and updates. We will share articles here when they are available.`} />
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[850px] rounded-2xl border border-border py-14 text-center sm:py-20">
          <span className="mx-auto grid size-14 place-items-center rounded-xl bg-green-soft text-primary"><BookOpen className="size-6" aria-hidden="true" /></span>
          <h2 className="mt-6 font-display text-2xl font-bold text-navy sm:text-3xl">No articles to share just yet.</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">{org.name} has news and perspectives to publish, you’ll find them here. In the meantime, we welcome a conversation.</p>
          <Button asChild className="mt-7 min-h-11 px-6"><Link to="/contact">Get in touch <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
}

export function ArticlePage() {
  return (
    <>
      <PageHero eyebrow="News & insights" title="No published article here yet." description={`This space is ready for ${org.name} perspectives and updates when verified articles are available.`} />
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
      <PageHero eyebrow="Contact" title="Let’s connect. Let’s collaborate. Let’s create impact." description="Have a question about our work, interested in a development partnership, or looking to collaborate? We would love to hear from you." />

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