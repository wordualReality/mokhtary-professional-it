/**
 * @file src/data/sk-app-content.ts
 * @summary Inhalt für das interaktive App-Phone-Mock auf /systeme-ki.
 */

export type SkJourneyId = 'focus' | 'stress' | 'sleep' | 'leadership' | 'nutrition';

export type SkTab = 'home' | 'programme' | 'plan' | 'inbox';

export const SK_TAB_ORDER: SkTab[] = ['home', 'programme', 'plan', 'inbox'];

export type SkJourney = {
  id: SkJourneyId;
  title: string;
  tagline: string;
  daysTotal: number;
  dayCurrent: number;
  progress: number;
  nextUnit: string;
  coachMessage: string;
  modules: number;
  duration: string;
  locked: boolean;
};

export const SK_JOURNEYS: SkJourney[] = [
  {
    id: 'focus',
    title: 'Fokus',
    tagline: '7 Tage Klarheit',
    daysTotal: 7,
    dayCurrent: 4,
    progress: 68,
    nextUnit: 'Atemübung · 6 Min',
    coachMessage: '„Wir sehen uns Donnerstag."',
    modules: 7,
    duration: '1 Woche',
    locked: false,
  },
  {
    id: 'stress',
    title: 'Stress Reset',
    tagline: 'Runterfahren',
    daysTotal: 5,
    dayCurrent: 2,
    progress: 42,
    nextUnit: 'Body Scan · 8 Min',
    coachMessage: '„Heute kurz, aber wirksam."',
    modules: 5,
    duration: '5 Tage',
    locked: false,
  },
  {
    id: 'sleep',
    title: 'Schlaf',
    tagline: 'Abends abschalten',
    daysTotal: 14,
    dayCurrent: 1,
    progress: 12,
    nextUnit: 'Abend-Routine · 10 Min',
    coachMessage: '„Start heute Abend."',
    modules: 14,
    duration: '2 Wochen',
    locked: false,
  },
  {
    id: 'leadership',
    title: 'Leadership',
    tagline: 'Führung im Alltag',
    daysTotal: 10,
    dayCurrent: 1,
    progress: 8,
    nextUnit: 'Modul 1 · Führungsrolle',
    coachMessage: '„Start mit Modul 1 · Haltung und Klarheit."',
    modules: 10,
    duration: '10 Module',
    locked: false,
  },
  {
    id: 'nutrition',
    title: 'Ernährung',
    tagline: 'Gewohnheiten im Alltag',
    daysTotal: 14,
    dayCurrent: 3,
    progress: 22,
    nextUnit: 'Einkaufsliste · 5 Min',
    coachMessage: '„Kleine Schritte, jede Woche messbar."',
    modules: 14,
    duration: '2 Wochen',
    locked: false,
  },
];

export const SK_DEFAULT_JOURNEY_ID: SkJourneyId = 'focus';

export const SK_STATS = [
  { id: 'streak', label: 'Streak', value: '12' },
  { id: 'week', label: 'Woche', value: '4/7' },
  { id: 'level', label: 'Level', value: 'Pro' },
] as const;

export const SK_QUICK_ACTIONS = [
  { id: 'breathe', label: 'Atmen' },
  { id: 'journal', label: 'Journal' },
  { id: 'checkin', label: 'Check-in' },
] as const;

export const SK_WEEK_DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as const;

export type SkPlanItem = {
  id: string;
  journeyId: SkJourneyId;
  title: string;
  meta: string;
  dayIndex: number;
  done: boolean;
};

/** Index in SK_WEEK_DAYS für „heute“ im Plan-Mock (Do). */
export const SK_PLAN_TODAY_INDEX = 3;

const SK_PLAN_DURATION: Record<SkJourneyId, string> = {
  focus: '6 Min',
  stress: '8 Min',
  sleep: '10 Min',
  leadership: '12 Min',
  nutrition: '5 Min',
};

/** Pro Journey eine Einheit pro Wochentag (Mo–So). */
const SK_PLAN_UNITS_BY_JOURNEY: Record<SkJourneyId, readonly string[]> = {
  focus: ['Atemübung', 'Fokus-Block', 'Deep Work', 'Atemübung', 'Fokus-Session', 'Review', 'Pause'],
  stress: ['Kurzpause', 'Reset-Audio', 'Body Scan', 'Body Scan', 'Entspannung', 'Check-in', 'Reset'],
  sleep: ['Schlaf-Check', 'Wind-down', 'Abend-Routine', 'Abend-Routine', 'Schlaf-Check', 'Spät abends', 'Review'],
  leadership: [
    'Modul · Haltung',
    'Übung',
    'Modul 1 · Führungsrolle',
    'Reflexion',
    'Gespräch',
    'Modul 2',
    'Review',
  ],
  nutrition: ['Planung', 'Rezept', 'Einkaufsliste', 'Einkaufsliste', 'Mahlzeiten-Check', 'Wochenreview', 'Vorbereitung'],
};

function planItemMeta(journeyTitle: string, journeyId: SkJourneyId, dayIndex: number, title: string): string {
  const duration = SK_PLAN_DURATION[journeyId];
  if (dayIndex === SK_PLAN_TODAY_INDEX && journeyId === 'focus' && title === 'Atemübung') {
    return `${journeyTitle} · ${duration} · heute`;
  }
  if (dayIndex === SK_PLAN_TODAY_INDEX && journeyId === 'focus' && title === 'Fokus-Session') {
    return `${journeyTitle} · Donnerstag 18:00`;
  }
  if (dayIndex === SK_PLAN_TODAY_INDEX) {
    return `${journeyTitle} · ${duration} · heute`;
  }
  return `${journeyTitle} · ${duration} · ${SK_WEEK_DAYS[dayIndex]}`;
}

function planItemDone(journeyId: SkJourneyId, dayIndex: number, title: string): boolean {
  if (dayIndex < SK_PLAN_TODAY_INDEX) return true;
  if (dayIndex > SK_PLAN_TODAY_INDEX) return false;
  return journeyId === 'focus' && title === 'Atemübung';
}

function planUnitsForDay(journeyId: SkJourneyId, dayIndex: number): string[] {
  if (journeyId === 'focus' && dayIndex === SK_PLAN_TODAY_INDEX) {
    return ['Atemübung', 'Fokus-Session'];
  }
  return [SK_PLAN_UNITS_BY_JOURNEY[journeyId][dayIndex]!];
}

function buildSkPlanItems(): SkPlanItem[] {
  const items: SkPlanItem[] = [];
  for (let dayIndex = 0; dayIndex < SK_WEEK_DAYS.length; dayIndex += 1) {
    for (const journey of SK_JOURNEYS) {
      const units = planUnitsForDay(journey.id, dayIndex);
      units.forEach((title, unitIndex) => {
        items.push({
          id: `p-${journey.id}-${dayIndex}${unitIndex > 0 ? `-${unitIndex}` : ''}`,
          journeyId: journey.id,
          title,
          meta: planItemMeta(journey.title, journey.id, dayIndex, title),
          dayIndex,
          done: planItemDone(journey.id, dayIndex, title),
        });
      });
    }
  }
  return items;
}

export const SK_PLAN_ITEMS: SkPlanItem[] = buildSkPlanItems();

export type SkInboxItem = {
  id: string;
  from: 'Coach' | 'System';
  text: string;
  unread: boolean;
};

export const SK_INBOX_ITEMS: SkInboxItem[] = [
  { id: 'i1', from: 'Coach', text: '„Guter Fortschritt diese Woche."', unread: true },
  { id: 'i2', from: 'System', text: 'Erinnerung: Session in 10 Min', unread: false },
  { id: 'i3', from: 'Coach', text: '„Atemübung vor der Session."', unread: false },
  { id: 'i4', from: 'System', text: 'Neues Modul: Stress Reset', unread: true },
];

export function getJourney(id: SkJourneyId): SkJourney {
  return SK_JOURNEYS.find((j) => j.id === id) ?? SK_JOURNEYS[0]!;
}
