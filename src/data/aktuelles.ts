/**
 * @file src/data/aktuelles.ts
 * @summary Hub Aktuelles auf mokhtary.de. Produktdetail bleibt auf mokhtary.com.
 */

import type { ProfilLocale } from './profil-content.locale';

export type AktuellesStatus = 'ready' | 'soon';
export type AktuellesProductId = 'kks' | 'arcava' | 'sovereign-os';

export const linkedinProfileHref = 'https://www.linkedin.com/in/aydin-mokhtary';

const com = 'https://mokhtary.com';

export function getAktuellesHub(locale: ProfilLocale) {
  if (locale === 'en') {
    return {
      meta: {
        title: 'Current work · Mokhtary',
        description:
          'Own builds in progress. The tax control suite is ready to click through. Arcava and Sovereign OS follow.',
      },
      kicker: 'Current',
      title: 'What is taking shape.',
      lead: 'Three own builds. You can already walk through the control suite. Arcava and Sovereign OS come next.',
      linkedin: {
        kicker: 'Presence',
        title: 'What I am writing now is on LinkedIn.',
        body: 'Regular notes on mandates, systems and what I am building.',
        label: 'LinkedIn profile',
        href: linkedinProfileHref,
      },
      cards: [
        {
          id: 'kks' as const,
          status: 'ready' as const,
          statusLabel: 'Open now',
          title: 'Kanzlei-Kontroll-Suite',
          pitch: 'Three checks, one worklist across all clients. Grey where a check cannot run. Product site: Revidia.de.',
          href: 'https://revidia.de',
          hrefExternal: true,
          cta: 'Open on Revidia',
          secondaryHref: `${com}/systeme/kks`,
          secondaryCta: 'Walk through the application',
        },
        {
          id: 'arcava' as const,
          status: 'soon' as const,
          statusLabel: 'Coming soon',
          title: 'Arcava',
          pitch: 'White-label coaching platform. Programmes from approved knowledge. The coach signs off.',
          href: `${com}/aktuelles/arcava`,
          cta: 'Read the outline',
        },
        {
          id: 'sovereign-os' as const,
          status: 'soon' as const,
          statusLabel: 'Coming soon',
          title: 'Sovereign OS',
          pitch: 'The runtime underneath. Consent, tenant, routing. The next step follows from state, not from a black box.',
          href: `${com}/aktuelles/sovereign-os`,
          cta: 'Read the outline',
        },
      ],
    } as const;
  }

  return {
    meta: {
      title: 'Aktuelles · Mokhtary',
      description:
        'Eigenentwicklungen in Arbeit. Die Kontroll-Suite können Sie schon durchklicken. Arcava und Sovereign OS folgen.',
    },
    kicker: 'Aktuelles',
    title: 'Was gerade entsteht.',
    lead: 'Drei Eigenentwicklungen. Die Kontroll-Suite können Sie schon durchklicken. Arcava und Sovereign OS folgen.',
    linkedin: {
      kicker: 'Präsenz',
      title: 'Was ich gerade schreibe, steht auf LinkedIn.',
      body: 'Regelmäßig zu Mandaten, Systemen und dem, was ich baue.',
      label: 'LinkedIn-Profil',
      href: linkedinProfileHref,
    },
    cards: [
      {
        id: 'kks' as const,
        status: 'ready' as const,
        statusLabel: 'Jetzt ansehen',
        title: 'Kanzlei-Kontroll-Suite',
          pitch: 'Drei Prüfungen, eine Arbeitsliste über alle Mandanten. Grau, wo eine Prüfung nicht laufen kann. Produktseite: Revidia.de.',
          href: 'https://revidia.de',
          hrefExternal: true,
          cta: 'KKS auf Revidia ansehen',
          secondaryHref: `${com}/de/systeme/kks`,
          secondaryCta: 'Durch die Anwendung gehen',
      },
      {
        id: 'arcava' as const,
        status: 'soon' as const,
        statusLabel: 'Demnächst',
        title: 'Arcava',
        pitch: 'White-Label-Coaching-Plattform. Programme aus freigegebenem Wissen. Der Coach gibt frei.',
        href: `${com}/de/aktuelles/arcava`,
        cta: 'Kurzbeschreibung lesen',
      },
      {
        id: 'sovereign-os' as const,
        status: 'soon' as const,
        statusLabel: 'Demnächst',
        title: 'Sovereign OS',
        pitch: 'Die Runtime darunter. Consent, Mandant, Routing. Der nächste Schritt folgt aus dem Zustand, nicht aus einer Blackbox.',
        href: `${com}/de/aktuelles/sovereign-os`,
        cta: 'Kurzbeschreibung lesen',
      },
    ],
  } as const;
}
