# Moments card: hover trail + typographic redesign

## Context

The homepage's `MomentsPreviewCard` (added earlier this session) currently shows a static
4-photo polaroid fan as a launching card into `/moments`. This spec replaces that fan with
an editorial typographic layout and adds a cursor-following photo trail on hover, ported
from the React Bits `ImageTrail` component the user supplied.

Scope is limited to `MomentsPreviewCard` and its new dependencies. The `/moments` page
itself is unchanged.

## Layout

`MomentsPreviewCard` keeps its existing chip (`off the record`), serif title (`moments`),
and description text, and its existing footer (live photo count + arrow button linking to
`/moments`).

Between the description and the footer, the static photo fan is removed. In its place: a
large italic serif **"moments"** wordmark, oversized, set at a slight rotation, sitting low
in the card — the same watermark motif already used behind the `/moments` page's own hero
(`app/moments/page.tsx`, the `text-[9rem] ... text-primary/[0.06] italic` span). This keeps
the card pure typography at rest, consistent with the page it launches into.

## Hover trail

On hover (desktop/hover-capable pointers only), a cursor-following trail of photos fades in
and out across the card, layered over the wordmark. Built from the user-supplied `ImageTrail`
reference component (gsap-based, 8 selectable motion variants), ported into the codebase as:

- `components/ui/ImageTrail.tsx`
- `components/ui/ImageTrail.module.css`

Ported faithfully (all 8 variants intact, selected via a `variant` prop) so swapping the
motion style later is a one-line prop change, not a rewrite. Default: `variant={1}` ("clean
fade" — the user's pick for this pass).

**Photo pool**: 10 photos, evenly sampled from `public/photos` server-side (same source
`/moments` already reads), passed down as a prop from `app/page.tsx` → `WorldsPreview` →
`MomentsPreviewCard` → `ImageTrail`. No hardcoded filenames, so the pool stays representative
as the archive grows.

**Guardrails**:
- Trail only mounts when `window.matchMedia('(hover: hover)').matches` — skipped entirely on
  touch devices, since a drag-to-trigger interaction doesn't translate to tap.
- Trail is skipped when `window.matchMedia('(prefers-reduced-motion: reduce)').matches`,
  consistent with the site's existing global reduced-motion rule in `globals.css`.
- Trail images render with `pointer-events: none` (already true in the reference CSS), so
  the card's click-through `<Link>` to `/moments` keeps working underneath the animation.

## Non-goals

- No redesign of the `/moments` page itself.
- No support for hand-curating which photos appear in the trail — sampling is automatic.
- No persistence of which variant is active — it's a hardcoded prop, changed in code when
  the user wants to try a different one.
