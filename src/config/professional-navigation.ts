/**
 * @file src/config/professional-navigation.ts
 * @summary Only allowed navigation surface for this standalone repo (section anchors, lang, legal).
 */

import { professionalItHref } from './navigation';

export interface ProfessionalNavItem {
  label: string;
  hash?: string;
  href?: string;
  external?: boolean;
  ariaLabel?: string;
}

export const professionalNavItemsDe: ProfessionalNavItem[] = [
  { label: 'Kompetenzen', hash: '#kenntnisse' },
  { label: 'Erfahrung', hash: '#erfahrung' },
  { label: 'Praxis', hash: '#praxis' },
  { label: 'Aktuelles', href: '/aktuelles' },
  {
    label: 'Studio',
    href: 'https://aydinstudios.de',
    external: true,
    ariaLabel: 'Studio, Aydin Studios',
  },
  {
    label: 'Revidia',
    href: 'https://revidia.de',
    external: true,
    ariaLabel: 'Revidia, Kanzlei-Kontroll-Suite',
  },
  { label: 'Kontakt', hash: '#kontakt' },
];

export const professionalNavItemsEn: ProfessionalNavItem[] = [
  { label: 'Capabilities', hash: '#kenntnisse' },
  { label: 'Experience', hash: '#erfahrung' },
  { label: 'Field Notes', hash: '#praxis' },
  { label: 'Current', href: '/en/aktuelles' },
  {
    label: 'Studio',
    href: 'https://aydinstudios.de',
    external: true,
    ariaLabel: 'Studio, Aydin Studios',
  },
  {
    label: 'Revidia',
    href: 'https://revidia.de',
    external: true,
    ariaLabel: 'Revidia, tax control suite',
  },
  { label: 'Contact', hash: '#kontakt' },
];

export const professionalItEnHref = '/en';
export const professionalItDeHref = '/';

/** Primary EN/DE site — cross-domain hreflang targets from mokhtary.de. */
export const mokhtaryComOrigin = 'https://mokhtary.com';

const crossDomainHreflangByDePath: Record<string, { de: string; en: string }> = {
  '/': { de: `${mokhtaryComOrigin}/de`, en: `${mokhtaryComOrigin}/` },
  '/en': { de: `${mokhtaryComOrigin}/de`, en: `${mokhtaryComOrigin}/` },
  '/impressum': {
    de: `${mokhtaryComOrigin}/de/impressum`,
    en: `${mokhtaryComOrigin}/imprint`,
  },
  '/datenschutz': {
    de: `${mokhtaryComOrigin}/de/datenschutz`,
    en: `${mokhtaryComOrigin}/privacy`,
  },
  '/en/imprint': {
    de: `${mokhtaryComOrigin}/de/impressum`,
    en: `${mokhtaryComOrigin}/imprint`,
  },
  '/en/privacy': {
    de: `${mokhtaryComOrigin}/de/datenschutz`,
    en: `${mokhtaryComOrigin}/privacy`,
  },
};

/** Resolve hreflang alternates on mokhtary.de → canonical mokhtary.com paths. */
export function resolveMokhtaryComAlternates(pathname: string): { de: string; en: string } {
  const path = pathname.replace(/\/$/, '') || '/';
  return crossDomainHreflangByDePath[path] ?? crossDomainHreflangByDePath['/']!;
}

export const professionalLegalPaths = {
  impressum: '/impressum',
  datenschutz: '/datenschutz',
} as const;

export const professionalLegalPathsEn = {
  imprint: '/en/imprint',
  privacy: '/en/privacy',
} as const;

export const navLinkClass =
  'inline-flex items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:bg-[var(--color-surface-light)] hover:text-[var(--color-base-dark)]';

export const navLinkMobileClass =
  'block rounded-xl px-4 py-3 text-base font-medium text-[var(--color-base-dark)] transition-colors hover:bg-[var(--color-surface-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]';

export const langLinkClass =
  'inline-flex items-center rounded-full border border-[var(--color-border-soft)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)]/30 hover:text-[var(--color-base-dark)]';

/**
 * Anker auf der Hauptseite; auf Legal-/Sub-Routen voller Pfad zur Sektion.
 */
export function resolveProfessionalNavHref(hash: string, pathname: string, baseHref = professionalItHref): string {
  const current = pathname.replace(/\/$/, '') || '/';
  const base = baseHref.replace(/\/$/, '') || '/';
  if (current === base) {
    return hash;
  }
  return `${base}${hash}`;
}

export function resolveNavItemHref(
  item: ProfessionalNavItem,
  pathname: string,
  baseHref = professionalItHref,
): string {
  if (item.href) return item.href;
  return resolveProfessionalNavHref(item.hash ?? '#', pathname, baseHref);
}

export function localeToggleHref(pathname: string, locale: 'de' | 'en'): string {
  const current = pathname.replace(/\/$/, '') || '/';
  if (current === '/aktuelles' || current === '/en/aktuelles') {
    return locale === 'en' ? '/aktuelles' : '/en/aktuelles';
  }
  return locale === 'en' ? professionalItDeHref : professionalItEnHref;
}
