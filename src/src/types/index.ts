// ─── Navigation ──────────────────────────────────────────────
export interface NavLink {
  label: string
  href: string
}

// ─── Services ────────────────────────────────────────────────
export interface Service {
  number: string
  title: string
  description: string
  tags: string[]
}

// ─── Process Steps ───────────────────────────────────────────
export interface ProcessStep {
  number: string
  title: string
  description: string
}

// ─── About Details ───────────────────────────────────────────
export interface AboutDetail {
  label: string
  value: string
}

// ─── Footer Links ─────────────────────────────────────────────
export interface FooterLink {
  label: string
  href: string
}
