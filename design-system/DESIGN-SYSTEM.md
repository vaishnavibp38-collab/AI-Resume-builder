# KodNest Premium Build System

A premium SaaS design system for a serious B2C product company. Not a student project. Calm, intentional, coherent, confident. One mind designed it—no visual drift.

---

## Design philosophy

- **Calm** — No animation noise, no parallax, no bounce. No gradients, no glassmorphism, no neon.
- **Intentional** — Every spacing and color comes from the token system. Whitespace is part of the design.
- **Coherent** — Same hover effect and border radius everywhere. No decorative fonts, no random sizes.
- **Confident** — Serif headlines, generous spacing, clear hierarchy. Not flashy, not loud, not playful, not hackathon-style.

---

## Color system (maximum 4 colors)

| Role          | Token               | Value                    |
|---------------|---------------------|--------------------------|
| Background    | `--kn-background`   | `#F7F6F3` (off-white)    |
| Primary text  | `--kn-text`         | `#111111`                |
| Accent        | `--kn-accent`       | `#8B0000` (deep red)     |
| Success       | `--kn-success`      | Muted green              |
| Warning       | `--kn-warning`      | Muted amber              |

Semantic aliases (same palette): `--kn-text-muted`, `--kn-border`, `--kn-border-hover`, `--kn-border-focus`, `--kn-accent-hover`. Use only these. No extra palette colors.

---

## Typography

- **Headings:** Serif font (`--kn-font-serif`), large (`--kn-heading-size`), confident, generous spacing.
- **Body:** Clean sans-serif (`--kn-font-sans`), 16–18px (`--kn-body-size`), line-height 1.6–1.8 (`--kn-body-line`), max 720px for text blocks (`--kn-body-max-width`).
- **Subtext:** One-line context; use `--kn-subtext-size`, `--kn-subtext-line`.
- No decorative fonts. No random sizes.

---

## Spacing system (consistent scale)

**Only:** 8px, 16px, 24px, 40px, 64px

| Token           | Value |
|-----------------|-------|
| `--kn-space-xs` | 8px   |
| `--kn-space-sm` | 16px  |
| `--kn-space-md` | 24px  |
| `--kn-space-lg` | 40px  |
| `--kn-space-xl` | 64px  |

Never use random spacing (e.g. 13px, 27px). Whitespace is part of design.

---

## Global layout structure

Every page must follow this order:

1. **Top Bar** — Left: project name. Center: progress indicator (Step X / Y). Right: status badge (Not Started / In Progress / Shipped).
2. **Context Header** — Large serif headline, 1-line subtext. Clear purpose. No hype language.
3. **Primary Workspace (70%)** — Where the main product interaction happens. Clean cards, predictable components, no crowding.
4. **Secondary Panel (30%)** — Step explanation (short), copyable prompt box, buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot. Calm styling.
5. **Proof Footer** — Persistent bottom section. Checklist style: □ UI Built □ Logic Working □ Test Passed □ Deployed. Each checkbox requires user proof input.

---

## Component rules

- **Primary button** — Solid deep red (`--kn-accent`). Secondary = outlined, same height and radius.
- **Same hover effect and border radius everywhere** — `--kn-radius`, transitions 150–200ms ease-in-out.
- **Inputs** — Clean borders, no heavy shadows. Clear focus state (`--kn-border-focus`).
- **Cards** — Subtle border, no drop shadows, balanced padding from spacing scale.

---

## Interaction rules

- **Transitions:** 150–200ms (`--kn-transition-duration`), ease-in-out (`--kn-transition-ease`). No bounce, no parallax.

---

## Error and empty states

- **Errors:** Explain what went wrong and how to fix it. Never blame the user. Use `.kn-error`, `.kn-error__title`, `.kn-error__message`, `.kn-error__fix`.
- **Empty states:** Provide next action. Never feel dead. Use `.kn-empty`, `.kn-empty__title`, `.kn-empty__message`, `.kn-empty__action`.

---

## File structure

```
design-system/
  index.css       ← Import this once to apply the full system
  tokens.css      ← Colors, spacing, typography, layout, interaction vars
  base.css        ← Reset, body, headings, text blocks
  layout.css      ← Top bar, context header, workspace, panel, proof footer
  components.css  ← Buttons, badges, cards, inputs, prompt box, panel actions
  states.css      ← Error and empty state blocks
  DESIGN-SYSTEM.md
```

Use the class names and CSS variables from these files so everything feels like one mind designed it. No visual drift.
