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

import { Users, ShieldCheck, MessagesSquare, Sprout } from "lucide-react";

// ─── Identity ────────────────────────────────────────────────────────────────

export const org = {
  /** Short name used in aria-labels, alt text, copyright, etc. */
  name: "WAFFOGAD",
  /** Full legal name */
  fullName: "Walad Foundation for Growth and Development",
  /** One-line tagline used in footer and meta */
  tagline: "Building conscious communities for a better and more sustainable future.",
};

// ─── Logo & Hero ─────────────────────────────────────────────────────────────

export const logo = { url: "/LOGO2.jpeg" };
export const heroImage = "/Hero5.jpg";

// ─── Contact ─────────────────────────────────────────────────────────────────

export const contact = {
  phone: "08061684333",
  email: "waffogadinigeria@gmail.com",
  address:
    "Suite 1, Alhaja Abebi Complex, Opposite Defunct Skye Bank, Ikirun, Osun State, Nigeria.",
  whatsapp: "https://wa.me/2348061684333",
  location: "Ikirun, Osun State, Nigeria",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Our work", to: "/work" },
  { label: "Our approach", to: "/approach" },
  { label: "Contact", to: "/contact" },
] as const;

// ─── Homepage hero copy ───────────────────────────────────────────────────────

export const heroCopy = {
  eyebrow: "Together we can",
  headline: ["Build A Better", "Future."],
  /** The word highlighted in brand green (must match part of headline) */
  accentLine: "Future.",
  subtext:
    "We are a non-governmental organization building conscious communities through dialogue, open governance, and sustainable development.",
  primaryCta: { label: "Discover our mission", to: "/about" as const },
  secondaryCta: { label: "Partner with us", to: "/partnerships" as const },
};

// ─── About section (homepage) ────────────────────────────────────────────────

export const aboutSection = {
  eyebrow: "Our mission",
  headline: ["We Believe Every Community", "Deserves A Better Future"],
  body: "WAFFOGAD exists to build conscious communities — empowered people who understand the issues that affect them and take part in shaping lasting solutions through dialogue, governance, and collective responsibility.",
  bullets: [
    "Open governance and civic participation",
    "Democracy and constructive community dialogue",
    "Sustainable development through strategic partnerships",
  ],
};

// ─── Commitments (four pillars) ───────────────────────────────────────────────

export const commitments = [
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

// ─── Approach steps ──────────────────────────────────────────────────────────

export const approachSteps = [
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

// ─── Audiences (who we work with) ────────────────────────────────────────────

export const audiences = [
  {
    title: "Young people",
    text: "Awareness, opportunities for participation, and a meaningful role in shaping society.",
    image: "/young people.jpg",
    alt: "Young adults listening and sharing ideas at a community gathering",
  },
  {
    title: "Community stakeholders",
    text: "Constructive engagement and community-driven development alongside citizens and local stakeholders.",
    image: "/hero1.jpg",
    alt: "Community stakeholders in conversation outdoors",
  },
  {
    title: "Development partners",
    text: "Shared commitment to good governance, democracy, and sustainable development.",
    image: "/Development partner.jpg",
    alt: "Community representatives discussing shared priorities",
  },
] as const;

// ─── Focus areas (Our work page) ─────────────────────────────────────────────

export const focusAreas = [
  {
    number: "01",
    title: "Open governance",
    short: "Trust begins with transparency.",
    description:
      "Transparent, accountable, and participatory governance is essential for strengthening public trust. We support civic awareness, responsible public engagement, and institutional accountability.",
    image: "/hero1.jpg",
    alt: "Community stakeholders sharing perspectives",
  },
  {
    number: "02",
    title: "Democracy",
    short: "Informed citizens shape society.",
    description:
      "A thriving democracy depends on people who understand their rights, responsibilities, and role in public decisions. We promote democratic values, constructive dialogue, and meaningful citizen participation.",
    image: "/young people.jpg",
    alt: "Young community members working through ideas together",
  },
  {
    number: "03",
    title: "Sustainable development",
    short: "Lasting progress is shared work.",
    description:
      "Sustainable development takes collective responsibility and long-term thinking. We encourage partnerships and community-driven approaches that contribute to inclusive growth.",
    image: "/Development partner.jpg",
    alt: "Community members gathered for an open discussion",
  },
] as const;

// ─── Programmes (homepage + work page) ───────────────────────────────────────

export const programmes = [
  {
    number: "01",
    tag: "Voter Education",
    title: "Voter Education Campaign — Ife North LGA",
    description:
      "In collaboration with INEC, WAFFOGAD carried out a voter education campaign in Ife North Local Government Area ahead of the August 2026 election — equipping citizens with knowledge of the voting process and encouraging responsible civic participation.",
    image: "/Osun1jpeg.jpeg",
    alt: "Voter education campaign in Ife North LGA",
    collaboratorLabel: "In collaboration with",
    collaborator: "INEC — Independent National Electoral Commission",
  },
  {
    number: "02",
    tag: "Community Engagement",
    title: "Voter Education Campaign — Odo-Otin LGA",
    description:
      "WAFFOGAD implemented a voter education campaign in Odo-Otin LGA, taking civic awareness directly into the community to promote informed voting, peaceful participation, and stronger democratic engagement.",
    image: "/Osun2.jpeg",
    alt: "Voter education campaign in Odo-Otin LGA",
    collaboratorLabel: "In collaboration with",
    collaborator: "INEC — Independent National Electoral Commission",
  },
  {
    number: "03",
    tag: "Electoral Observation",
    title: "YIAGA AFRICA — Watching The Votes Project",
    description:
      "Serving as Osun State Contact Person, WAFFOGAD contributed to this citizen-led electoral observation initiative — supporting transparency, accountability, and public confidence in the August 2026 Osun governorship election.",
    image: "/Osun3.jpeg",
    alt: "YIAGA AFRICA Watching The Votes electoral observation",
    collaboratorLabel: "Role",
    collaborator: "Osun State Contact Person",
  },
] as const;

// ─── About page ──────────────────────────────────────────────────────────────

export const aboutPage = {
  vision:
    "A world of conscious communities — where people are informed, institutions are accountable, governance is open, and development is sustainable for generations to come.",
  mission:
    "To build conscious communities and promote sustainable development through constructive dialogue, civic education, open governance, democratic participation, and strategic partnerships that address the root causes of community challenges.",
  values: [
    "Constructive dialogue",
    "Community consciousness",
    "Open governance",
    "Democratic participation",
    "Strategic partnership",
    "Sustainable development",
  ],
};

// ─── Brand colors (reference only — actual values live in src/styles.css) ────
//
// To change brand colors, edit these two tokens in src/styles.css:
//   --primary: oklch(0.49 0.16 146);   ← brand green
//   --navy:    oklch(0.32 0.13 260);   ← deep navy blue
//
// Use https://oklch.com to pick new colors.
