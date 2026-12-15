/**
 * ORG CONFIG — edit this file to rebrand the site for a new organisation.
 *
 * When duplicating this project for a new NGO:
 * 1. Replace images in /public (logo, hero, programme photos)
 * 2. Update every value in this file
 * 3. Update page meta titles/descriptions in src/routes/*.tsx
 * 4. Update vercel.json "name" field
 * That's all — the rest of the site picks up these values automatically.
 */

import { Users, Sprout, BookOpen, Heart } from "lucide-react";

// ─── Identity ────────────────────────────────────────────────────────────────

export const org = {
  /** Short name used in aria-labels, alt text, copyright, etc. */
  name: "MDRF",
  /** Full legal name */
  fullName: "Michael Dato Relief Foundation",
  /** One-line tagline used in footer and meta */
  tagline: "Empowering the less privileged to rise above poverty and build self-sustained lives.",
};

// ─── Logo & Hero ─────────────────────────────────────────────────────────────

export const logo = { url: "/MDRF Logo.jpeg" };
export const heroImage = "/HHH (2).JPG";

// ─── Contact ─────────────────────────────────────────────────────────────────
// NOTE: The organisation profile did not include contact details.
// Replace the placeholder values below with MDRF's real phone, email, and address.

export const contact = {
  phone: "08033449569 / 07038333497",
  email: "info@mdrfoundation.org",
  address: "Abuja, Nigeria",
  whatsapp: "https://wa.me/2348033449569",
  location: "Abuja, Nigeria",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Our work", to: "/work" },
  { label: "Our approach", to: "/approach" },
  { label: "Board of Trustees", to: "/board-of-trustees" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

// ─── Homepage hero copy ───────────────────────────────────────────────────────

export const heroCopy = {
  eyebrow: "Together we can",
  headline: ["Empower. Educate.", "End Poverty."],
  /** The word highlighted in brand green (must match part of headline) */
  accentLine: "End Poverty.",
  subtext:
    "We equip widows, orphans, and vulnerable children with the skills, education, and support they need to earn a living, stay in school, and build a future beyond poverty.",
  primaryCta: { label: "Discover our mission", to: "/about" as const },
  secondaryCta: { label: "Partner with us", to: "/partnerships" as const },
};

// ─── About section (homepage) ────────────────────────────────────────────────

export const aboutSection = {
  eyebrow: "Our mission",
  headline: ["Every Person Deserves", "A Way Out Of Poverty"],
  body: "MDRF exists to break the cycle of poverty by empowering those society often overlooks — widows, orphans, and less privileged children. Through skills acquisition, entrepreneurship training, and education support, we help vulnerable people learn, earn, and build self-sustained lives.",
  bullets: [
    "Skills acquisition for widows and vulnerable women",
    "Education support for orphans and less privileged children",
    "Entrepreneurship that leads to lasting self-reliance",
  ],
};

// ─── Commitments (four pillars) ───────────────────────────────────────────────

export const commitments = [
  {
    number: "01",
    title: "Empowerment",
    description: "Equipping people with practical skills so they can earn a living and provide for themselves.",
    icon: Sprout,
  },
  {
    number: "02",
    title: "Education",
    description: "Keeping children in school and opening doors to a future beyond poverty.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Compassion",
    description: "Reaching the most vulnerable with dignity, respect, and practical support.",
    icon: Heart,
  },
  {
    number: "04",
    title: "Self-reliance",
    description: "Building livelihoods that last long beyond our intervention.",
    icon: Users,
  },
] as const;

// ─── Approach steps ──────────────────────────────────────────────────────────

export const approachSteps = [
  {
    number: "01",
    title: "Identify those in need",
    text: "We reach widows, orphans, and vulnerable members in poor communities, listening to understand their circumstances and needs before pursuing solutions.",
  },
  {
    number: "02",
    title: "Equip with skills",
    text: "We provide entrepreneurship and vocational training — from fashion design to catering — that enables beneficiaries to learn, earn, and become self-sustained.",
  },
  {
    number: "03",
    title: "Keep children in school",
    text: "We pay tuition and exam fees and provide learning materials so less privileged children stay in education and out of poverty.",
  },
  {
    number: "04",
    title: "Build self-reliance",
    text: "We guide beneficiaries toward sustainable livelihoods where they can support themselves and their families without ongoing dependence.",
  },
  {
    number: "05",
    title: "Sustain the impact",
    text: "We nurture lasting change so families stay out of poverty and communities grow stronger for generations to come.",
  },
] as const;

// ─── Audiences (who we work with) ────────────────────────────────────────────

export const audiences = [
  {
    title: "Widows",
    text: "Skills acquisition and entrepreneurship training that opens a path to earning, independence, and dignity.",
    image: "/IMG-20231107-WA0054.jpg",
    alt: "MDRF team with women beneficiaries at a community empowerment programme",
  },
  {
    title: "Orphans & vulnerable children",
    text: "Tuition support, school materials, and a real chance to break out of poverty through education.",
    image: "/young people.jpg",
    alt: "Young women full of joy — the future MDRF education support helps protect",
  },
  {
    title: "Development partners",
    text: "Shared commitment to ending poverty and expanding access to education across communities in Nigeria.",
    image: "/IMG-20231107-WA0052.jpg",
    alt: "MDRF founder speaking at a foundation event with the MDRF banner",
  },
] as const;

// ─── Focus areas (Our work page) ─────────────────────────────────────────────

export const focusAreas = [
  {
    number: "01",
    title: "Skills Acquisition",
    short: "Equipping people to earn and thrive.",
    description:
      "Through our Learn to Thrive project, we train widows, orphans, and vulnerable community members in fashion design, catering and decoration, shoe making, graphics design, and bead making — practical skills that lead to income and self-reliance.",
    image: "/women.jpg",
    alt: "MDRF team on a community visit supporting women in skills empowerment",
  },
  {
    number: "02",
    title: "Education",
    short: "Keeping children in school and out of poverty.",
    description:
      "Through our Educate a Child project, we pay tuition and exam fees — including WAEC — and provide basic writing materials for orphans and less privileged children. Education is one of the surest means to end extreme poverty in our time.",
    image: "/New hero.jpg",
    alt: "MDRF team with children and community members at a foundation education event",
  },
  {
    number: "03",
    title: "Relief & Empowerment",
    short: "Reaching the most vulnerable with practical support.",
    description:
      "We provide direct relief and small business empowerment to widows and vulnerable families in poor communities, helping them start and sustain income-generating activities that create lasting change.",
    image: "/IMG-20230518-WA0045.jpg",
    alt: "MDRF community health outreach providing free medical services",
  },
] as const;

// ─── Programmes (homepage + work page) ───────────────────────────────────────

export const programmes = [
  {
    number: "01",
    tag: "Skills Acquisition",
    title: "Learn to Thrive Project (L2T)",
    description:
      "Our flagship entrepreneurship and skills acquisition programme trains widows, orphans, and vulnerable community members to learn, earn, and lift their families out of poverty. Training covers fashion design, catering and decoration, shoe making, graphics design, and bead making.",
    image: "/IMG-20231107-WA0054.jpg",
    alt: "MDRF team at a Learn to Thrive community empowerment programme",
    collaboratorLabel: "Training fields",
    collaborator: "Fashion Design · Catering · Shoe Making · Graphics · Bead Making",
  },
  {
    number: "02",
    tag: "Education",
    title: "Educate a Child Project",
    description:
      "We believe education is one of the surest means to end extreme poverty. Through Educate a Child, we pay tuition and exam fees — including WAEC — and provide basic writing materials for orphans and less privileged children, keeping them in school and on the path to a better future.",
    image: "/New hero.jpg",
    alt: "MDRF team with children supported through the Educate a Child project",
    collaboratorLabel: "Why it matters",
    collaborator: "Over 121 million children are out of school worldwide",
  },
  {
    number: "03",
    tag: "Empowerment",
    title: "Women Small Business Empowerment",
    description:
      "We support widows and vulnerable women with small business empowerment in communities like Angwa Rimi, Kwamba, and Suleja in Niger State — helping them start income-generating activities that create lasting self-reliance.",
    image: "/HHH (4).JPG",
    alt: "MDRF founder Helen Kande Umar receiving an Award of Honour for outstanding empowerment work",
    collaboratorLabel: "Locations served",
    collaborator: "Niger State · Nasarawa State · FCT, Abuja",
  },
] as const;

// ─── Past projects (Our work page) ───────────────────────────────────────────

export const pastProjects = [
  {
    title: "Women Small Business Empowerment",
    location: "Angwa Rimi, Kwamba, Suleja — Niger State",
    description:
      "Empowered widows and vulnerable women with support to start and grow small businesses.",
  },
  {
    title: "Free Exercise Books Distribution",
    location: "Pilot Primary School, Karu — Nasarawa State",
    description:
      "Distributed free exercise books and writing materials to pupils from poor homes.",
  },
  {
    title: "Free Exercise Books Distribution",
    location: "Angwa Rimi Primary School, Kwamba, Suleja — Niger State",
    description:
      "Distributed free exercise books and writing materials to less privileged pupils.",
  },
  {
    title: "Free Exercise Books Distribution",
    location: "L.E.A Primary School, Kwamba, Suleja — Niger State",
    description:
      "Distributed free exercise books and writing materials to less privileged pupils.",
  },
  {
    title: "Tuition & WAEC Exam Fee Support",
    location: "Niger State & Nasarawa State",
    description:
      "Paid tuition fees and WAEC exam fees for less privileged children to keep them in school.",
  },
  {
    title: "Entrepreneurship Development Enlightenment",
    location: "Government Day Secondary School & Solrem International School, Kwamba, Suleja",
    description:
      "Ran entrepreneurship development enlightenment campaigns to inspire and guide young people.",
  },
  {
    title: "Cinematography & Photography Training",
    location: "Abuja Enterprise Agency",
    description:
      "Sponsored less privileged youths in cinematography and photography training.",
  },
  {
    title: "Fashion Design Training",
    location: "Tripple B Fashion Academy, Suleja & Kameo Kreations, Abuja",
    description:
      "Sponsored female youths in fashion design training at partner academies.",
  },
] as const;

// ─── Sustainable Development Goals ───────────────────────────────────────────

export const sdgs = [
  {
    number: "1",
    title: "No Poverty",
    description:
      "Ending poverty in all its forms by empowering the less privileged with skills and opportunities to sustain themselves.",
  },
  {
    number: "4",
    title: "Quality Education",
    description:
      "Ensuring inclusive, equitable education by keeping less privileged children in school and out of poverty.",
  },
] as const;

// ─── About page ──────────────────────────────────────────────────────────────

export const aboutPage = {
  vision:
    "To provide a world-class skills acquisition centre for vocational training of youths and other members of society, especially those from less privileged homes.",
  mission:
    "To eradicate poverty by empowering widows, orphans, and the less privileged through skills acquisition, entrepreneurship development, and education — helping them build self-sustained lives and break free from poverty.",
  values: [
    "Integrity",
    "Honesty",
    "Service to humanity",
    "Compassion",
    "Empowerment",
    "Self-reliance",
  ],
};

// ─── Brand colors (reference only — actual values live in src/styles.css) ────
//
// To change brand colors, edit these two tokens in src/styles.css:
//   --primary: oklch(0.49 0.16 146);   ← brand green
//   --navy:    oklch(0.32 0.13 260);   ← deep navy blue
//
// Use https://oklch.com to pick new colors.
