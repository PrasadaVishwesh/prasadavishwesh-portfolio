# Portfolio refresh inspired by the uploaded reference

## Scope
- Use the uploaded AXON page as visual inspiration, not as content to copy: near-black surfaces, crisp white type, restrained amber accents, precise technical details, and a compact navigation bar.
- Apply the new visual direction consistently to the portfolio home page and all existing project detail pages.
- Keep Prasada's current portrait, resume download, page content, routes, project links, theme toggle, contact form, and integrations intact.
- Make the dark appearance the initial presentation while preserving an accessible light-mode option.

## Implementation
- Establish the reference palette and consistent typography, borders, section spacing, focus states, and reduced-motion behavior with shared semantic theme tokens.
- Restyle the header, hero, and portfolio sections with a sharper editorial hierarchy; feature the current portrait in the first viewport.
- Restyle project detail pages using the same tokens and clearer, unframed layouts without removing their technical content or actions.
- Preserve the existing React + Vite architecture and avoid new backend or route changes.

## Verification
- Inspect the homepage and project pages at desktop and mobile sizes.
- Check the portrait, saved theme toggle, navigation, project links, resume download, and contact form presentation.
- Review preview diagnostics and the resulting build before committing.