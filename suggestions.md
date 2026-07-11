# Favique — Site-wide UX and Product Suggestions

Scope: whole site, based on current routes, shared components, generator flows, content, responsive behavior, accessibility, performance, and SEO. This is a recommendation backlog only; no implementation is included.

## Product direction

Favique should feel like one focused favicon workspace, not a collection of separate utilities. The strongest user journey is:

1. Choose a starting source: image, text, emoji, or logo.
2. Edit while seeing a persistent favicon preview.
3. Download one clearly explained favicon pack.
4. Show framework-specific installation instructions immediately after download.

Keep Colors and Tutorials as supporting tools. Present them after the four creation paths, not with equal visual weight everywhere.

## P0 — Fix first

### 1. Create one shared tool layout

Current Generator, Converter, Emoji, Logos, and Colors pages use similar headings but different form, preview, spacing, and action patterns. Build a shared `ToolShell` with:

- Compact page intro.
- Main workspace: controls + live preview.
- Sticky preview/action panel on desktop.
- Stacked controls then sticky bottom action on mobile.
- Shared result state: preview sizes, pack contents, download button, install next step.
- Consistent max width, section gaps, card radius, borders, and headings.

Suggested files: `src/components/banner.tsx`, `src/components/shared/generator.tsx`, `converter.tsx`, `logos.tsx`, `emoji/*`, `colors/index.tsx`.

Acceptance: moving between tools should not require relearning where preview, primary action, validation, or help lives.

### 2. Make preview persistent and useful

Preview is core value. Do not hide it until a result exists or place it far above/below controls.

- Show initial preview from default values.
- Show realistic browser-tab preview plus 16, 32, 180, and 512 px samples.
- Label dimensions; avoid three unlabeled decorative images.
- Use checkerboard behind transparent images.
- Add light/dark tab-background toggle.
- Keep preview visible while desktop users edit.
- On mobile, provide collapsible preview or small sticky preview chip.

Acceptance: every control change gives visible feedback without scrolling.

### 3. Clarify primary action and generation model

Some tools update live while forms imply submission; Generator has a form without a visible submit button in the form. Standardize behavior:

- Live-generate preview after valid edits.
- Use one primary button: `Download favicon pack`.
- Use secondary actions only for `Reset`, `Randomize`, or format-specific export.
- Keep action text stable; during work show spinner + `Creating pack…`.
- Disable action with nearby reason, not disabled state alone.
- Confirm success with file name and pack summary.

Acceptance: one obvious next action at any point.

### 4. Repair landmarks and navigation semantics

- Add skip link: `Skip to main content`.
- Render page content inside one `<main id="main-content">` in app layout or shared route shell.
- Use actual Next.js `Link` elements for internal nav instead of buttons calling `router.push`.
- Add `aria-current="page"` to active link; do not rely on underline alone.
- Make mobile sheet trigger at least 44×44 px.
- Close mobile sheet after navigation and return focus predictably.
- Give mobile sheet a visible navigation heading.

Suggested files: `src/app/layout.tsx`, `src/components/shared/navbar.tsx`.

Acceptance: site is fully navigable by keyboard and landmarks are clear in a screen reader.

### 5. Fix mobile layout rules globally

Adopt shared mobile rules instead of page-specific patches:

- 16 px page gutter; never depend on `overflow-x-hidden` to conceal layout bugs.
- 44 px minimum touch targets.
- Inputs 48–56 px high; helper/error text directly below its field.
- Full-width primary actions below 480 px.
- Two-column forms collapse to one column before fields become cramped.
- Popovers/dialogs use viewport-aware width and safe-area spacing.
- Sticky bottom action includes `env(safe-area-inset-bottom)`.
- Long color strings, file names, URLs, and code wrap or scroll locally.

Remove `!overflow-x-hidden` from `body` only after locating and fixing overflow sources.

## P1 — High-value improvements

### 6. Rework home-page hierarchy

Home currently gives six cards nearly equal prominence. Lead with user intent:

- Hero title: outcome, not broad claim. Example: `Create a complete favicon pack in seconds.`
- Primary CTA: `Upload an image`.
- Secondary options directly below: `Use text`, `Use emoji`, `Create a logo`.
- Show one compact product preview of generated files/browser tabs.
- Group Colors and Tutorials under `Utilities and guides`.
- Add trust points near CTA: free, local/browser processing if accurate, no signup, included formats.
- Add a short `What you get` section: ICO, PNG sizes, Apple touch icon, manifest, HTML snippets.

Suggested file: `src/components/shared/home/index.tsx`.

### 7. Simplify global navigation

Six desktop links plus Author, coffee, and theme controls compete for attention.

- Primary nav: `Create`, `Logo`, `Colors`, `Guides`.
- Put Image/Text/Emoji inside a `Create` menu or segmented landing choice.
- Move Author and donation to footer; optionally keep donation as subtle icon/menu item.
- Keep theme toggle icon-only with clear accessible label and tooltip.
- Use a compact sticky header; add subtle backdrop blur only if contrast remains strong.

### 8. Improve forms

- Group controls by task: Content, Appearance, Export.
- Put advanced manifest fields inside `Advanced options`, collapsed by default.
- Add explicit constraints and examples before errors occur.
- Keep units inside or beside numeric controls.
- Pair sliders with editable numeric input; sliders alone are imprecise and harder for keyboard users.
- Add Reset to defaults with confirmation only when meaningful work would be lost.
- Preserve form state when users temporarily navigate to Colors or Tutorials.
- Auto-save non-sensitive settings to local storage.
- Ensure every visible label maps to a unique input `id`; generator manifest labels currently need verification.

### 9. Improve upload UX

- Make drop zone primary, with `Choose image` secondary.
- State accepted types and max file size before selection.
- Show image dimensions, type, size, and transparency after upload.
- Explain cropping; offer contain/fill and background color choices.
- Validate bad type, oversized file, corrupt image, and tiny source with specific recovery text.
- Allow drag replacement and clipboard paste into drop zone.
- Never discard selected image when validation of an unrelated field fails.

Suggested file: `src/components/shared/converter.tsx`.

### 10. Make error, loading, and empty states consistent

Create shared patterns for inline errors, page errors, skeletons, and success notices.

- Use `aria-live="polite"` for status and `role="alert"` for blocking errors.
- Replace vague `Please try again later` with cause/recovery when known.
- Always clear loading state in `finally`; Logos download path can leave loading active on failure.
- Replace `console.log(error)` with user-safe reporting plus optional monitoring.
- Add retry action when emoji/font data fails; current empty state can look like valid zero results.
- Avoid delaying essential first interaction work with nested `requestIdleCallback`; load only heavy secondary data lazily.

### 11. Build a consistent design system

Define reusable tokens/patterns instead of repeated arbitrary values:

- Page width: 1280 px maximum.
- Gutter: 16 / 24 / 32 px.
- Section spacing: 48 / 64 / 80 px.
- Control heights: 40 compact, 48 default, 56 prominent.
- Radius scale: controls, cards, feature cards; avoid one-off `rounded-[24px]` and `rounded-[1.25rem]` unless tokenized.
- Standard muted panel, interactive card, tool panel, status badge, and preview frame.
- Stronger focus ring and non-color hover/active cues.

Font config also needs cleanup: global theme references Geist variables while layout applies Concert One. Use a readable UI/body font; reserve decorative font for logo or selected display headings. Long forms and tutorials need high-legibility body typography.

Suggested files: `src/styles/globals.css`, `src/app/layout.tsx`, shared UI components.

## P2 — Growth, trust, and polish

### 12. Improve copy and naming

- Replace `The best Favicon Generator` with a provable product benefit.
- Use consistent terms: `Emoji`, not mixed `Emoji/Emojis`; `Squarespace`, not `SquareSpace`; `Terms of Use`, not `Terms and Use`.
- Emoji page says graphics come from `emoji-picker-react` while attribution names Twemoji; make source statement accurate.
- Avoid repeated page descriptions that restate titles.
- Explain what a favicon pack contains before download.
- Use sentence case consistently.

### 13. Upgrade tutorials into installation outcomes

- After download, show tabs for HTML, Next.js, React/Vite, WordPress, Shopify, Squarespace.
- Add copy buttons for code and paths.
- Include a file-tree preview.
- Link each generated asset to its purpose.
- Add `Did this work?` troubleshooting section: cache, CDN, browser tab, Apple touch icon, manifest.
- Surface relevant tutorial contextually from each tool, not only in generic footer/resources.

### 14. Accessibility pass

- Test keyboard-only use for nav, color picker, font combobox, sliders, dialogs, and emoji grid.
- Use real list/listbox/grid semantics for emoji selection; each emoji needs an accessible name.
- Mark decorative previews `alt=""`; give informative tutorial images descriptive alt text instead of blanket empty alt.
- Ensure dialog titles and descriptions always connect to dialog content.
- Do not encode valid/invalid status by green/red alone; keep icon + text.
- Check text and border contrast in both themes, especially `muted-foreground`, subtle borders, and 11 px uppercase badges.
- Respect `prefers-reduced-motion` for loader, transitions, top loader, and hover motion.
- Keep zoom enabled and verify at 200–400%.
- Add automated axe checks plus manual VoiceOver/NVDA smoke tests.

### 15. Performance

- Measure bundle/page cost before optimizing; set budgets for initial JS and route transitions.
- Keep heavy libraries route-scoped: emoji dataset, JSZip, canvas/SVG logic, font data.
- Consider virtualizing or progressively rendering emoji grids.
- Avoid loading all font metadata/assets before font selector opens.
- Cache generated previews; debounce canvas work without making controls feel delayed.
- Move non-essential ads fully below critical interaction; verify ad scripts do not cause layout shift or block input.
- Reserve image/ad dimensions to prevent CLS.
- Use `next/image` where appropriate and verify SVG cover sizing.
- Add bundle analysis to release checks.

### 16. SEO and discovery

- Give each route a unique canonical URL; root layout canonical should not accidentally override route intent.
- Keep unique title, description, Open Graph title/image, and structured data per tool/tutorial.
- Add `SoftwareApplication` structured data to tools and `HowTo`/`Article` only where content qualifies.
- Add breadcrumbs consistently on nested tutorials.
- Strengthen internal links between generator outcome and relevant installation guide.
- Generate distinct OG images for high-value routes.
- Review sitemap inclusion and `lastModified` strategy.
- Avoid keyword-stuffed global description; write concise user-facing copy.

### 17. Privacy and trust

- State clearly whether image/font processing happens locally or leaves device; only claim local processing after confirming every path.
- Explain ads and analytics in privacy policy.
- Add consent controls where legally required for target regions.
- Do not send uploaded assets to analytics/error tools.
- Add link to source code or package details if openness is part of trust story.
- Show supported browsers and file-format compatibility in help content.

### 18. Analytics focused on user success

Track product events without capturing entered text, colors tied to identities, or uploaded files:

- Tool selected.
- Valid source provided.
- Preview generated.
- Download started/succeeded/failed.
- Installation guide opened.
- Error category.

Primary funnel: landing → tool start → valid preview → successful download → guide opened. Use this to prioritize friction, not vanity page views.

## Route-specific notes

### Home

- Remove duplicate horizontal padding: Home wraps `Banner`, while `Banner` already owns page padding.
- Reduce large gap between hero and first action; CTAs should visually belong to hero.
- Make whole card focus state as visible as hover state.

### Generator

- Show preview from defaults.
- Add visible download action inside workspace.
- Use numeric inputs with sliders.
- Move manifest naming under advanced export settings.
- Label preview sizes for assistive tech and sighted users.

### Converter

- Prioritize drop/upload, then crop/fit, then export metadata.
- Keep preview beside controls on wide screens.
- Explain source quality and output behavior.

### Emoji

- Add search, recently used, skin-tone handling, and category chips/select.
- Render emoji options as named buttons with selected/focus state.
- Load first useful category quickly; progressively add remaining data.
- Fix source/attribution copy.

### Logos

- Separate favicon mark from horizontal banner/logo output; current page mixes outcomes.
- Add contrast warning for foreground/background combinations.
- Keep randomize reversible with Undo.
- Reset loading reliably on errors.
- Verify font license metadata rather than exporting `Unknown` when data is available.

### Colors

- Keep narrow swatch trigger + wider popover, matching recent layout direction.
- Mobile: picker row then full-width input row.
- Add copy actions only where output is stable and valid.
- Add contrast checker for text/background pairs; this connects Colors to favicon accessibility.
- Preserve converted values when switching formats.

### Tutorials/legal

- Use readable article width around 65–75 characters.
- Add table of contents for long tutorials.
- Ensure screenshots have useful alt text or captions.
- Add updated date and tested platform/version where relevant.
- Keep legal pages plain, searchable, and linked in footer.

## Suggested implementation order

### Phase 1 — Foundation

- Shared `ToolShell`, layout tokens, landmarks, skip link.
- Navigation semantics and mobile target sizes.
- Shared status/error/loading patterns.
- Fix copy inaccuracies and stuck loading paths.

### Phase 2 — Core workflows

- Persistent preview and one download action.
- Rebuild Converter and Generator first; highest-intent entry points.
- Apply same pattern to Emoji and Logos.
- Standardize Colors within supporting-tool variant.

### Phase 3 — Completion and growth

- Post-download installation panel.
- Home hierarchy and trust messaging.
- Tutorial upgrades and contextual links.
- SEO/schema, analytics funnel, performance budgets.

## Release checklist

- Test widths: 320, 375, 390, 768, 1024, 1280, 1440 px.
- Test touch and keyboard separately.
- Test light/dark, 200% zoom, reduced motion, and high contrast.
- Test empty, invalid, loading, success, retry, offline, and large-file states.
- Test Chrome, Safari, Firefox, and Edge from supported browser policy.
- Run lint, typecheck, production build, axe, and Core Web Vitals checks.
- Verify every route title, canonical, Open Graph preview, sitemap entry, and internal link.
- Verify generated ZIP contents, file names, dimensions, manifest, and installation snippets.

## Success targets

- User reaches useful preview within 30 seconds.
- Primary action identifiable within 5 seconds on each tool page.
- No horizontal page overflow at 320 px.
- No critical automated accessibility violations.
- All controls usable by keyboard.
- Download errors always recoverable without losing work.
- Core Web Vitals pass at 75th percentile on mobile.
- Higher valid-preview → successful-download conversion over time.
