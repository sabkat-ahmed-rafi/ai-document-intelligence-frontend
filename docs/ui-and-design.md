# UI & Design System

## Theme & Palette

The app supports two themes stored in `localStorage` under `docintel-theme` and applied before first paint via an inline script in `src/app/layout.tsx` (preventing flash of wrong theme):

- **Warm Cream (Light)**: Canvas `#FAF8F5`, Surface `#FFFFFF`, Subtle `#F4EFE6`, Borders `stone-200/300`, Text `stone-900` / `stone-600`.
- **Obsidian (Dark, default)**: Canvas `#0C0A09`, Surface `#141210`, Subtle `#1F1C18`, Borders `stone-800`, Text `stone-100` / `stone-400`.
- **Single Accent**: `amber-600` (light) / `amber-500` (dark). Semantic statuses use `emerald` (ready/success) and `rose` (error/destructive).

Do not mix cool grays (`slate`, `gray`) or secondary brand hues (`indigo`, `purple`) into components.

## Shared UI Primitives (`src/components/ui/`)

| Component | When to Use |
| --- | --- |
| `Button` | All primary, outline, ghost, accent, and danger actions (`active:scale-[0.97]`, explicit transition properties). |
| `Input` | Form fields with label above input, optional icons, and inline error text below. |
| `Modal` | All dialogs. Handles `Escape` key, backdrop click, body scroll lock, ARIA attributes, and entrance animation. |
| `ConfirmDialog` | Destructive confirmations (deleting documents or collections). Never use `window.confirm()`. |

## Motion Standards (`src/app/globals.css`)

- Custom easing tokens: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for entrances and UI responses.
- Never use `transition-all` or `transition: all` — specify exact properties (`transition-colors`, `transition-[border-color,box-shadow,transform]`).
- Modals enter from `scale(0.96)` + `opacity: 0` (never `scale(0)`), staying under `200ms`.
- `@media (prefers-reduced-motion: reduce)` degrades animations to fast fades.

## Copywriting Rules

Write from the end user's perspective in plain, sentence-case English:
- **Avoid internal engineering jargon** in UI labels (no `BM25`, `HNSW`, `RRF`, `pgvector`, `Docling`, `chunks`, `vector embeddings`, or raw UUIDs).
- **No emojis** in UI chrome (buttons, select options, alerts). Use `lucide-react` icons consistently.
- **Consistent action labels**: One label per intent (e.g., "Upload", "Delete", "Save changes").
