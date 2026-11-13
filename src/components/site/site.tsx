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
import logo from "@/assets/waffogad-logo.jpeg.asset.json";
import heroImage from "@/assets/community-dialogue-hero.jpg";
import partnershipImage from "@/assets/community-partnership.jpg";
import youthImage from "@/assets/youth-dialogue.jpg";

const contact = {
  phone: "08061684333",
  email: "waffogadinigeria@gmail.com",
  address: "Suite 1, Alhaja Abebi Complex, Opposite Defunct Skye Bank, Ikirun, Osun State, Nigeria.",
  whatsapp: "https://wa.me/2348061684333",
};

const navigation = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Our work", to: "/work" },
  { label: "Our approach", to: "/approach" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "News & insights", to: "/news" },
  { label: "Contact", to: "/contact" },
] as const;

const commitments = [
  {
    number: "01",
    title: "Conscious communities",
    description: "Promoting awareness, participation, and informed communities.",
    icon: Users,
  },
  {
    number: "02",
    title: "Open governance",
    description: "Encouraging transparency, accountability, and responsible public engagement.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Democratic values",
    description: "Supporting democratic awareness and constructive civic participation.",
    icon: MessagesSquare,
  },
  {
    number: "04",
    title: "Sustainable development",
    description: "Encouraging long-term solutions through collaboration and collective responsibility.",
    icon: Sprout,
  },
] as const;

const focusAreas = [
  {
    number: "01",
    title: "Open governance",
    short: "Trust begins with transparency.",
    description:
      "Transparent, accountable, and participatory governance is essential for strengthening public trust. We support civic awareness, responsible public engagement, and institutional accountability.",
    image: partnershipImage,
    alt: "Community stakeholders sharing perspectives beneath a tree",
  },
  {
    number: "02",
    title: "Democracy",
    short: "Informed citizens shape society.",
    description:
      "A thriving democracy depends on people who understand their rights, responsibilities, and role in public decisions. We promote democratic values, constructive dialogue, and meaningful citizen participation.",
    image: youthImage,
    alt: "Young community members working through ideas together",
  },
  {
    number: "03",
    title: "Sustainable development",
    short: "Lasting progress is shared work.",
    description:
      "Sustainable development takes collective responsibility and long-term thinking. We encourage partnerships and community-driven approaches that contribute to inclusive growth.",
    image: heroImage,
    alt: "Community members gathered for an open discussion",
  },
] as const;

const approachSteps = [
  {
    number: "01",
    title: "Listen and understand",
    text: "Understand the realities, concerns, and needs of communities and stakeholders before pursuing solutions.",
  },
  {
    number: "02",
    title: "Engage through dialogue",
    text: "Encourage open conversations and peaceful engagement around issues that affect society.",
  },
  {
    number: "03",
    title: "Build strategic partnerships",
    text: "Bring communities, institutions, development partners, and stakeholders together around shared aims.",
  },
  {
    number: "04",
    title: "Pursue systemic solutions",
    text: "Look beyond immediate challenges to understand structures and underlying issues that need to change.",
  },
  {
    number: "05",
    title: "Promote sustainable impact",
    text: "Pursue lasting value, stronger communities, and long-term development.",
  },
] as const;

const audiences = [
  {
    title: "Young people",
    text: "Awareness, opportunities for participation, and a meaningful role in shaping society.",
    image: youthImage,
    alt: "Young adults listening and sharing ideas at a community gathering",
  },
  {
    title: "Community stakeholders",
    text: "Constructive engagement and community-driven development alongside citizens and local stakeholders.",
    image: partnershipImage,
    alt: "Community stakeholders in conversation outdoors",
  },
  {
    title: "Development partners",
    text: "Shared commitment to good governance, democracy, and sustainable development.",
    image: heroImage,
    alt: "Community representatives discussing shared priorities",
  },
] as const;

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" aria-label="WAFFOGAD home" className="inline-flex shrink-0 items-center">
      <img
        src={logo.url}
        alt="WAFFOGAD — Walad Foundation for Growth and Development"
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
            Walad Foundation for Growth and Development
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
              WAFFOGAD is committed to building conscious communities, promoting open governance, strengthening democracy, and advancing sustainable development through dialogue, collaboration, and systemic solutions.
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
          <p>© 2026 WAFFOGAD — Walad Foundation for Growth and Development. All Rights Reserved.</p>
          <p>Ikirun, Osun State, Nigeria</p>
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
    <section className="bg-navy px-5 py-16 text-navy-foreground sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1260px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
        <div className="max-w-3xl">
          <Eyebrow light>Collective action</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[48px]">Together, we can build communities that move forward.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-navy-foreground/75">Sustainable development requires shared vision, collective responsibility, and meaningful partnerships. Let’s talk about what we can work toward together.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="min-h-12 bg-primary px-5 text-primary-foreground hover:bg-primary/90"><Link to="/partnerships">Partner with WAFFOGAD <ArrowRight aria-hidden="true" /></Link></Button>
          <Button asChild variant="outline" className="min-h-12 border-navy-foreground/40 bg-transparent px-5 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"><Link to="/contact">Talk to our team</Link></Button>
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
    <div className="space-y-7">
      <div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center bg-green-soft text-primary"><Phone className="size-5" aria-hidden="true" /></span><div><h3 className="font-display text-base font-bold text-navy">Phone / WhatsApp</h3><a className="mt-1 inline-block text-sm text-muted-foreground hover:text-primary" href={`tel:${contact.phone}`}>{contact.phone}</a></div></div>
      <div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center bg-green-soft text-primary"><Mail className="size-5" aria-hidden="true" /></span><div><h3 className="font-display text-base font-bold text-navy">Email</h3><a className="mt-1 inline-block break-all text-sm text-muted-foreground hover:text-primary" href={`mailto:${contact.email}`}>{contact.email}</a></div></div>
      <div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center bg-green-soft text-primary"><MapPin className="size-5" aria-hidden="true" /></span><div><h3 className="font-display text-base font-bold text-navy">Address</h3><p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">{contact.address}</p></div></div>
      <Button asChild className="min-h-12"><a href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Chat with us on WhatsApp <ArrowUpRight aria-hidden="true" /></a></Button>
    </div>
  );
}

function ContactSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[1260px]">
        <SectionHeading eyebrow="Get in touch" title="Let’s connect. Let’s collaborate. Let’s create impact." description="Have a question about our work, or interested in collaboration? We would love to hear from you." />
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <ContactDetails />
          {!compact ? <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"><ContactForm /></div> : <Button asChild variant="outline" className="w-fit min-h-11"><Link to="/contact">Visit our contact page <ArrowRight aria-hidden="true" /></Link></Button>}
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
      <section className="site-hero relative isolate flex min-h-[620px] items-center overflow-hidden bg-navy text-navy-foreground sm:min-h-[680px]">
        <img src={heroImage} alt="Community members gathered around a table in conversation" width={1920} height={1280} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 lg:px-16">
          <div className="max-w-[780px]">
            <Eyebrow light>Building conscious communities</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] sm:text-5xl lg:text-[66px]">Building conscious communities for a better and more sustainable future.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-navy-foreground/85 sm:text-lg sm:leading-8">Meaningful development begins with informed people, responsible leadership, constructive dialogue, and communities empowered to shape their own future.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="min-h-12 px-5"><Link to="/about">Discover our mission <ArrowRight aria-hidden="true" /></Link></Button>
              <Button asChild variant="outline" className="min-h-12 border-navy-foreground/50 bg-transparent px-5 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"><Link to="/partnerships">Partner with us <ArrowUpRight aria-hidden="true" /></Link></Button>
            </div>
          </div>
        </div>
        <a href="#welcome" aria-label="Scroll to welcome section" className="absolute bottom-6 right-6 hidden items-center gap-2 text-xs font-semibold text-navy-foreground/75 sm:flex">Discover WAFFOGAD <ArrowDown className="size-4" aria-hidden="true" /></a>
      </section>

      <section id="welcome" className="px-5 py-16 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <div className="relative min-w-0 pb-8 pr-5 sm:pr-10">
            <img src={partnershipImage} alt="A community leader sharing a perspective with local participants" width={1920} height={1280} loading="lazy" className="aspect-[5/4] w-full object-cover" />
            <div className="absolute bottom-0 right-0 w-[48%] border-[8px] border-background sm:border-[12px]">
              <img src={youthImage} alt="Young people collaborating around a shared plan" width={1920} height={1280} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
            <p className="absolute bottom-1 left-0 bg-background/90 px-3 py-2 text-[10px] font-semibold text-muted-foreground">Illustrative photography</p>
          </div>
          <div>
            <SectionHeading eyebrow="Welcome to WAFFOGAD" title="Development begins when communities become conscious of their power." />
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-muted-foreground">
              <p>Walad Foundation for Growth and Development (WAFFOGAD) is a non-governmental organization established as a hub for building conscious communities, promoting sustainable development, strengthening partnerships, and creating lasting social impact.</p>
              <p>The challenges confronting communities are interconnected. Addressing them takes more than temporary interventions: it calls for informed citizens, responsive institutions, constructive engagement, and solutions that address root causes.</p>
              <p>We believe sustainable progress happens when people understand the issues affecting them and take part in shaping solutions.</p>
            </div>
            <Button asChild variant="link" className="mt-5 h-auto p-0 text-base font-semibold text-primary"><Link to="/about">Discover our story <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </div>
      </section>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading eyebrow="What guides us" title="Four commitments. One shared future." description="The principles that shape how we think about community, institutions, and lasting progress." />
          <div className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="border-t border-line-strong py-6 lg:py-8">
                <div className="flex items-center justify-between"><span className="font-display text-sm font-bold text-primary">{number}</span><Icon className="size-5 text-navy" aria-hidden="true" /></div>
                <h3 className="mt-8 font-display text-xl font-bold text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading eyebrow="What we stand for" title="Creating change through the issues that matter." description="Our work is guided by three interconnected pillars that support inclusive communities, responsible governance, and sustainable development." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {focusAreas.map((item) => <ImageCard key={item.number} image={item.image} alt={item.alt} eyebrow={item.number} title={item.title} description={item.description} to="/work" />)}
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

      <section className="px-5 py-16 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading eyebrow="How we create impact" title="From understanding problems to building lasting solutions." description="A considered, collaborative process that begins with listening and looks beyond immediate challenges." />
          <div className="mt-14 grid gap-0 md:grid-cols-2 lg:grid-cols-5">
            {approachSteps.map((step) => (
              <article key={step.number} className="relative border-l border-line-strong pb-9 pl-6 last:pb-0 md:odd:pr-5 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-7 lg:odd:pr-6">
                <span className="absolute -left-[5px] top-0 size-[9px] rounded-full bg-primary lg:-top-[5px]" aria-hidden="true" />
                <span className="font-display text-sm font-bold text-primary">{step.number}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </article>
            ))}
          </div>
          <Button asChild variant="link" className="mt-10 h-auto p-0 text-base font-semibold text-primary"><Link to="/approach">Explore our approach <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>

      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading eyebrow="Collective action" title="Development is a shared responsibility." description="The future we envision calls for the commitment and participation of people and institutions across different sectors." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map((item) => <ImageCard key={item.title} image={item.image} alt={item.alt} title={item.title} description={item.text} to="/partnerships" />)}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Our world" title="People and perspectives, in conversation." description="Illustrative images that reflect the themes of community participation, shared learning, and constructive dialogue." />
            <p className="shrink-0 pb-1 text-xs text-muted-foreground">Illustrative photography</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <img src={heroImage} alt="Community members in dialogue" width={1920} height={1280} loading="lazy" className="col-span-2 aspect-[1.55] w-full object-cover sm:row-span-2 sm:aspect-auto sm:h-full" />
            <img src={youthImage} alt="Young people developing ideas together" width={1920} height={1280} loading="lazy" className="aspect-square w-full object-cover" />
            <img src={partnershipImage} alt="Community stakeholders exchanging views" width={1920} height={1280} loading="lazy" className="aspect-square w-full object-cover" />
            <img src={partnershipImage} alt="Local partners sharing a thoughtful discussion" width={1920} height={1280} loading="lazy" className="aspect-square w-full object-cover object-left" />
            <img src={heroImage} alt="Participants listening during a community conversation" width={1920} height={1280} loading="lazy" className="aspect-square w-full object-cover object-right" />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface-warm px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1260px] items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div><Eyebrow>Latest news & insights</Eyebrow><h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">Conversations and perspectives that move communities forward.</h2><p className="mt-4 text-sm leading-6 text-muted-foreground">Updates will appear here when WAFFOGAD has news to share.</p></div>
          <Button asChild variant="outline" className="min-h-11 w-fit"><Link to="/news">News & insights <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
      <PartnershipBand />
      <ContactSection compact />
    </>
  );
}

function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="bg-surface-warm px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1260px]">
        <p className="mb-6 text-sm font-semibold text-muted-foreground"><Link to="/" className="hover:text-primary">Home</Link><ChevronRight className="mx-1 inline size-3.5" aria-hidden="true" /><span className="text-navy">{eyebrow}</span></p>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-[60px]">{title}</h1>
        <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{description}</p>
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
        <img src={image} alt={alt} width={1920} height={1280} loading="lazy" className="aspect-[5/4] w-full object-cover" />
        <div><SectionHeading eyebrow={eyebrow} title={title} /><div className="mt-6 space-y-4 text-[15px] leading-7 text-muted-foreground">{children}</div></div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A foundation for conscious communities and lasting development." description="Walad Foundation for Growth and Development (WAFFOGAD) is a non-governmental organization established as a hub for community consciousness, sustainable development, and strategic partnerships." />
      <SplitImageSection eyebrow="Our story" title="Progress begins with understanding." image={partnershipImage} alt="Community members talking together in a thoughtful exchange">
        <p>WAFFOGAD was established to bring people and ideas together around the issues that shape community life. We believe meaningful progress grows from informed citizens, responsive institutions, and constructive engagement.</p>
        <p>Rather than treating complex challenges as isolated problems, we look toward collaboration and the systems that shape people’s lives. Our work is grounded in dialogue, participation, and a shared commitment to sustainable development.</p>
      </SplitImageSection>
      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading eyebrow="Our purpose" title="A clear purpose, guided by people and possibility." description="Our work centers on community consciousness, open governance, democratic values, partnership, and sustainable development." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="border-t-2 border-primary bg-background p-7 sm:p-9"><Compass className="size-6 text-primary" aria-hidden="true" /><h3 className="mt-5 font-display text-2xl font-bold text-navy">Vision</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">WAFFOGAD’s official vision statement has not yet been supplied.</p></article>
            <article className="border-t-2 border-navy bg-background p-7 sm:p-9"><BookOpen className="size-6 text-navy" aria-hidden="true" /><h3 className="mt-5 font-display text-2xl font-bold text-navy">Mission</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">WAFFOGAD’s official mission statement has not yet been supplied.</p></article>
          </div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading eyebrow="Our values" title="The principles behind our work." />
          <div className="mt-9 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {["Constructive dialogue", "Community consciousness", "Open governance", "Democratic participation", "Strategic partnership", "Sustainable development"].map((value) => <p key={value} className="flex items-center gap-3 border-b border-border py-5 font-display text-base font-semibold text-navy"><Check className="size-4 shrink-0 text-primary" aria-hidden="true" />{value}</p>)}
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
      <PageHero eyebrow="Our work" title="Working toward a more informed, engaged, and sustainable future." description="WAFFOGAD’s work is shaped by three connected focus areas. They reflect our commitment to conscious communities, responsible governance, and sustainable development." />
      {focusAreas.map((area, index) => (
        <section key={area.number} className={index % 2 === 1 ? "bg-surface-warm px-5 py-16 sm:px-8 lg:py-24" : "px-5 py-16 sm:px-8 lg:py-24"}>
          <div className={`mx-auto grid max-w-[1260px] items-center gap-9 lg:grid-cols-2 lg:gap-16 ${index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <img src={area.image} alt={area.alt} width={1920} height={1280} loading="lazy" className="aspect-[5/4] w-full object-cover" />
            <div><p className="font-display text-sm font-bold text-primary">{area.number} / Focus area</p><h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">{area.title}</h2><p className="mt-3 font-display text-lg font-semibold text-navy/80">{area.short}</p><p className="mt-5 text-base leading-7 text-muted-foreground">{area.description}</p><Button asChild className="mt-7 min-h-11"><Link to="/partnerships">Explore partnership <ArrowRight aria-hidden="true" /></Link></Button></div>
          </div>
        </section>
      ))}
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
          <div className="lg:sticky lg:top-32 lg:self-start"><Eyebrow>How we work</Eyebrow><h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">Listen first. Work together. Look for lasting change.</h2><p className="mt-5 text-base leading-7 text-muted-foreground">Our approach reflects a belief in systemic correction rather than confrontation.</p></div>
          <div className="space-y-0 border-l border-line-strong">
            {approachSteps.map((step, index) => <article key={step.number} className="relative pb-11 pl-7 last:pb-0 sm:pl-10"><span className="absolute -left-[6px] top-1 grid size-3 place-items-center rounded-full bg-primary ring-4 ring-background" aria-hidden="true" /><p className="font-display text-sm font-bold text-primary">STEP {step.number}</p><h3 className="mt-3 font-display text-xl font-bold text-navy sm:text-2xl">{step.title}</h3><p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{step.text}</p>{index === 1 ? <p className="mt-5 border-l-2 border-primary bg-green-soft px-5 py-4 font-display text-base font-semibold leading-6 text-navy">“Whatever dialogue could not achieve, certainly force cannot do.”</p> : null}</article>)}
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
      <PageHero eyebrow="Partnerships" title="Good work moves further when we move together." description="Sustainable development is a shared responsibility. WAFFOGAD welcomes conversations and collaborations with people and institutions who share a commitment to community consciousness, open governance, democracy, and sustainable development." />
      <SplitImageSection eyebrow="Why partnership matters" title="Shared purpose. Thoughtful collaboration." image={heroImage} alt="A community group listening and working through ideas together">
        <p>Complex community challenges call for more than a single perspective. Thoughtful collaboration can bring community knowledge, institutional experience, and shared responsibility into the same conversation.</p>
        <p>We welcome opportunities to explore common ground with young people, community stakeholders, development organizations, public institutions, and individuals who share our values.</p>
        <p>Partnerships described here are opportunities for future collaboration, not a claim of existing formal partnerships.</p>
      </SplitImageSection>
      <section className="bg-surface-warm px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1260px]"><SectionHeading eyebrow="Who we work with" title="Different perspectives, shared responsibility." description="We welcome conversations with people and organizations interested in inclusive, constructive, and sustainable development." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">{audiences.map((item) => <ImageCard key={item.title} image={item.image} alt={item.alt} title={item.title} description={item.text} to="/partnerships" />)}</div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 lg:py-24"><div className="mx-auto max-w-[1260px]"><SectionHeading eyebrow="Start a conversation" title="Let’s explore what we can do together." description="Tell us what you are interested in. We welcome partnership inquiries and conversations about shared development objectives." /><div className="mt-10 max-w-3xl"><ContactForm /></div></div></section>
    </>
  );
}

export function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News & insights" title="Conversations, ideas, and perspectives that move communities forward." description="A place for WAFFOGAD news, insights, and updates. We will share articles here when they are available." />
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[850px] border-y border-border py-14 text-center sm:py-20">
          <span className="mx-auto grid size-14 place-items-center bg-green-soft text-primary"><BookOpen className="size-6" aria-hidden="true" /></span>
          <h2 className="mt-6 font-display text-2xl font-bold text-navy sm:text-3xl">No articles to share just yet.</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">When WAFFOGAD has news and perspectives to publish, you’ll find them here. In the meantime, we welcome a conversation.</p>
          <Button asChild className="mt-7 min-h-11"><Link to="/contact">Get in touch <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
}

export function ArticlePage() {
  return (
    <>
      <PageHero eyebrow="News & insights" title="No published article here yet." description="This space is ready for WAFFOGAD perspectives and updates when verified articles are available." />
      <section className="px-5 py-16 sm:px-8 lg:py-24"><div className="mx-auto max-w-3xl"><div className="flex items-center gap-3 border-y border-border py-5 text-sm text-muted-foreground"><span>WAFFOGAD</span><span aria-hidden="true">/</span><span>News & insights</span></div><p className="mt-8 text-base leading-7 text-muted-foreground">No article content has been published for this page. Return to News & Insights to see available updates.</p><Button asChild variant="outline" className="mt-6 min-h-11"><Link to="/news">Back to news <ArrowRight aria-hidden="true" /></Link></Button></div></section>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s connect. Let’s collaborate. Let’s create impact." description="Have a question about our work, interested in a development partnership, or looking to collaborate? We would love to hear from you." />
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1260px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div><SectionHeading eyebrow="Reach WAFFOGAD" title="We’d be glad to hear from you." description="Choose the way that works best for you. Our team can be reached directly by phone, email, and WhatsApp." /><div className="mt-10"><ContactDetails /></div></div>
          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"><h2 className="mb-6 font-display text-2xl font-bold text-navy">Send an inquiry</h2><ContactForm /></div>
        </div>
      </section>
      <section className="bg-surface-warm px-5 py-10 sm:px-8"><div className="mx-auto flex max-w-[1260px] items-start gap-4"><MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" /><p className="max-w-3xl text-sm leading-6 text-muted-foreground">{contact.address}<br />A map is not shown because verified location coordinates have not been supplied.</p></div></section>
    </>
  );
}

export function PageContent({ children }: { children: ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}