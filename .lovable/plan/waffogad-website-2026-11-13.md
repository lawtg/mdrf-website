# WAFFOGAD Website

Build a complete, responsive WAFFOGAD website from the supplied design brief, logo, and Charius visual reference. Use the reference for editorial photography, strong whitespace, image-led sections, varied backgrounds, and a memorable full-width hero, while preserving WAFFOGAD’s own identity.

## Experience

- Create a polished homepage with the supplied organization introduction, four commitments, three focus areas, guiding quote, five-step approach, collaboration audiences, illustrative photo gallery, partnership call to action, honest news empty state, contact details, and substantial footer.
- Add About, Our Work, Our Approach, Partnerships, News & Insights, Contact, and an individual article template. Do not invent organizational history, formal vision/mission statements, news, projects, partners, testimonials, team members, impact figures, or social links.
- Use the uploaded logo without changing its artwork. Apply the specified green/navy palette, premium editorial typography, accessible sticky desktop navigation, and a usable mobile menu.
- Use generated documentary-style images as illustrative imagery, never as proof of WAFFOGAD activities.
- Provide validated contact fields and explicit feedback; without a configured sending service, clearly say the message was not sent and offer email/WhatsApp instead.
- Give each content page unique metadata and ensure the homepage replaces the starter placeholder.

## Technical details

- Keep the app on TanStack Start. Add shared site layout/content modules and separate content route files.
- Use semantic design tokens in `src/styles.css`; load heading/body fonts via the root route head.
- Store the uploaded logo as a Lovable asset pointer and derive the favicon from a square copy in `public/`.
- Do not add backend functionality for this frontend-only brief.
- Run the existing route test and verify the live preview, including mobile widths, plus the current build log.