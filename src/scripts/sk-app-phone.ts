/**
 * @file src/scripts/sk-app-phone.ts
 * @summary Interaktiver App-Phone-Mock auf /systeme-ki (Journeys, Tabs, Session).
 */

import {
  SK_TAB_ORDER,
  SK_DEFAULT_JOURNEY_ID,
  SK_PLAN_TODAY_INDEX,
  SK_JOURNEYS,
  getJourney,
  type SkJourneyId,
  type SkTab,
} from '../data/sk-app-content';

const ROOT_SEL = '[data-sk-app-phone]';
const SCREEN_SEL = '[data-sk-app-screen]';
const RING_CIRCUMFERENCE = 113;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function flashPress(el: HTMLElement): void {
  el.classList.add('sk-app-tap--pressed');
  window.setTimeout(() => el.classList.remove('sk-app-tap--pressed'), 220);
}

function initSkAppPhone(root: HTMLElement): void {
  const screen = root.querySelector<HTMLElement>(SCREEN_SEL);
  if (!screen) return;

  const reduced = prefersReducedMotion();
  const greeting = root.querySelector<HTMLElement>('[data-sk-app-greeting]');
  const sub = root.querySelector<HTMLElement>('[data-sk-app-sub]');
  const valueEl = root.querySelector<HTMLElement>('[data-sk-app-progress-value]');
  const ringEl = root.querySelector<SVGCircleElement>('[data-sk-app-ring]');
  const journeyKicker = root.querySelector<HTMLElement>('[data-sk-app-journey-kicker]');
  const journeyDay = root.querySelector<HTMLElement>('[data-sk-app-journey-day]');
  const nextUnit = root.querySelector<HTMLElement>('[data-sk-app-next-unit]');
  const coachMsg = root.querySelector<HTMLElement>('[data-sk-app-coach-msg]');
  const sheetTitle = root.querySelector<HTMLElement>('[data-sk-app-sheet-title]');
  const notifyBadge = root.querySelector<HTMLElement>('[data-sk-app-notify-badge]');
  const cta = root.querySelector<HTMLButtonElement>('[data-sk-app-cta]');
  const toast = root.querySelector<HTMLElement>('[data-sk-app-toast]');
  const sheet = root.querySelector<HTMLElement>('[data-sk-app-sheet]');
  const sheetTimer = root.querySelector<HTMLElement>('[data-sk-app-sheet-timer]');
  const tabBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-sk-app-panel]')];
  const journeyBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-journey]')];
  const programmeBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-programme]')];
  const weekDays = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-week-day]')];
  const planRows = [...root.querySelectorAll<HTMLElement>('[data-sk-app-plan-row]')];
  const planItems = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-plan-item]')];
  const inboxItems = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-inbox-item]')];
  const quickBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-quick]')];
  const miniCards = [...root.querySelectorAll<HTMLButtonElement>('[data-sk-app-card]')];
  const rail = root.querySelector<HTMLElement>('[data-sk-app-rail]');

  let activeTab: SkTab = 'home';
  let activeJourneyId: SkJourneyId = SK_DEFAULT_JOURNEY_ID;
  let activeWeekDay = SK_PLAN_TODAY_INDEX;
  let sessionActive = false;
  let demoTimer: ReturnType<typeof setInterval> | null = null;
  let toastTimer: ReturnType<typeof setTimeout> | null = null;
  let sessionTimer: ReturnType<typeof setInterval> | null = null;
  let sessionSeconds = 0;
  let progressPct = getJourney(activeJourneyId).progress;
  let userPausedDemo = false;
  let live = false;
  let journeyDemoIndex = 0;

  const setProgress = (pct: number) => {
    progressPct = Math.max(0, Math.min(100, pct));
    if (valueEl) valueEl.textContent = `${progressPct}%`;
    if (ringEl) {
      ringEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - progressPct / 100));
    }
  };

  const setJourney = (id: SkJourneyId, fromUser = false) => {
    const journey = getJourney(id);
    if (journey.locked) {
      showToast('Programm · mit Pro freischalten');
      return;
    }
    if (fromUser) userPausedDemo = true;
    activeJourneyId = id;
    setProgress(journey.progress);

    if (journeyKicker) journeyKicker.textContent = `${journey.title} · ${journey.duration}`;
    if (journeyDay) {
      journeyDay.textContent =
        journey.dayCurrent > 0 ? `Tag ${journey.dayCurrent} von ${journey.daysTotal}` : 'Noch nicht gestartet';
    }
    if (sub) sub.textContent = `Heute: ${journey.title}`;
    if (nextUnit) nextUnit.textContent = journey.nextUnit;
    if (coachMsg) coachMsg.textContent = journey.coachMessage;
    if (sheetTitle) sheetTitle.textContent = journey.nextUnit.split('·')[0]?.trim() ?? journey.title;

    const markActive = (el: HTMLElement, on: boolean) => {
      el.classList.toggle('is-journey-active', on);
    };

    journeyBtns.forEach((btn) => markActive(btn, btn.dataset.skAppJourney === id));
    programmeBtns.forEach((btn) => markActive(btn, btn.dataset.skAppProgramme === id));

    programmeBtns.forEach((btn) => {
      const j = getJourney(btn.dataset.skAppProgramme as SkJourneyId);
      const pct = btn.querySelector('.sk-app__programme-pct');
      if (pct && !j.locked) pct.textContent = `${j.progress}%`;
    });

    filterPlanRows();
  };

  const filterPlanRows = () => {
    planRows.forEach((row) => {
      const day = Number(row.dataset.day ?? -1);
      row.classList.toggle('is-plan-hidden', day !== activeWeekDay);
    });
  };

  const setWeekDay = (index: number, fromUser = false) => {
    activeWeekDay = index;
    if (fromUser) userPausedDemo = true;
    weekDays.forEach((btn) => {
      btn.classList.toggle('is-week-active', Number(btn.dataset.skAppWeekDay) === index);
    });
    filterPlanRows();
  };

  const showToast = (text: string) => {
    if (!toast) return;
    const label = toast.querySelector<HTMLElement>('[data-sk-app-toast-text]');
    if (label) label.textContent = text;
    toast.hidden = false;
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => {
        if (!toast.classList.contains('is-visible')) toast.hidden = true;
      }, 350);
    }, 2600);
  };

  const updateNotifyBadge = () => {
    const unread = inboxItems.filter((i) => i.classList.contains('is-unread')).length;
    if (notifyBadge) {
      notifyBadge.textContent = String(unread);
      notifyBadge.hidden = unread === 0;
    }
  };

  const setTab = (tab: SkTab, fromUser = false) => {
    activeTab = tab;
    if (fromUser) userPausedDemo = true;
    screen.dataset.skAppTab = tab;
    tabBtns.forEach((btn) => {
      const on = btn.dataset.skAppTab === tab;
      btn.classList.toggle('sk-app__tab--active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    panels.forEach((panel) => {
      const show = panel.dataset.skAppPanel === tab;
      panel.hidden = !show;
      if (show) {
        panel.classList.remove('sk-app__panel--replay');
        void panel.offsetWidth;
        panel.classList.add('sk-app__panel--replay');
      }
    });
    root.querySelectorAll<HTMLElement>('[data-sk-app-bullet]').forEach((bullet, i) => {
      bullet.classList.toggle('is-active', i === SK_TAB_ORDER.indexOf(tab));
    });
  };

  const scrollRailToActive = () => {
    if (reduced || !rail) return;
    const active = rail.querySelector<HTMLElement>('.is-journey-active');
    active?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  };

  const closeSheet = () => {
    sessionActive = false;
    if (sessionTimer) window.clearInterval(sessionTimer);
    sessionTimer = null;
    sessionSeconds = 0;
    screen.classList.remove('is-session-live');
    if (sheet) {
      sheet.classList.remove('is-open');
      window.setTimeout(() => {
        if (!sheet.classList.contains('is-open')) sheet.hidden = true;
      }, 380);
    }
    if (cta) {
      cta.textContent = 'Session starten';
      cta.classList.remove('is-running');
    }
    const j = getJourney(activeJourneyId);
    if (sub) sub.textContent = `Heute: ${j.title}`;
    setProgress(j.progress);
  };

  const openSession = () => {
    if (sessionActive) {
      closeSheet();
      return;
    }
    const journey = getJourney(activeJourneyId);
    if (journey.locked) {
      showToast('Programm zuerst freischalten');
      return;
    }
    sessionActive = true;
    userPausedDemo = true;
    screen.classList.add('is-session-live');
    if (sheet) {
      sheet.hidden = false;
      sheet.classList.add('is-open');
    }
    if (cta) {
      cta.textContent = 'Session beenden';
      cta.classList.add('is-running');
    }
    if (sub) sub.textContent = `Session läuft · ${journey.title}`;
    setProgress(Math.min(100, progressPct + 4));
    sessionSeconds = 0;
    if (sessionTimer) window.clearInterval(sessionTimer);
    sessionTimer = window.setInterval(() => {
      sessionSeconds += 1;
      if (sheetTimer) {
        const m = Math.floor(sessionSeconds / 60);
        const s = sessionSeconds % 60;
        sheetTimer.textContent = `${m}:${s.toString().padStart(2, '0')}`;
      }
      if (sessionSeconds % 3 === 0) {
        setProgress(Math.min(100, progressPct + 3));
      }
    }, 1000);
    showToast('Session gestartet');
  };

  const runDemoStep = () => {
    if (!live || userPausedDemo || reduced || sessionActive) return;
    const step = SK_TAB_ORDER.indexOf(activeTab);
    const nextTab = SK_TAB_ORDER[(step + 1) % SK_TAB_ORDER.length]!;
    setTab(nextTab);

    if (nextTab === 'home') {
      const unlocked = SK_JOURNEYS.filter((j) => !j.locked);
      journeyDemoIndex = (journeyDemoIndex + 1) % unlocked.length;
      setJourney(unlocked[journeyDemoIndex]!.id);
      scrollRailToActive();
      showToast('Push · Session in 10 Min');
    }
    if (nextTab === 'plan') setProgress(Math.min(100, progressPct + 2));
  };

  const startLive = () => {
    if (live) return;
    live = true;
    root.classList.add('is-phone-live');
    setJourney(SK_DEFAULT_JOURNEY_ID);
    setWeekDay(3);
    setTab('home');
    updateNotifyBadge();
    if (reduced) return;
    demoTimer = window.setInterval(runDemoStep, 4500);
    window.setTimeout(() => showToast('Push · Session in 10 Min'), 1400);
  };

  const stopLive = () => {
    live = false;
    userPausedDemo = false;
    root.classList.remove('is-phone-live');
    if (demoTimer) window.clearInterval(demoTimer);
    if (toastTimer) window.clearTimeout(toastTimer);
    if (sessionTimer) window.clearInterval(sessionTimer);
    demoTimer = null;
    toastTimer = null;
    sessionTimer = null;
    closeSheet();
    setJourney(SK_DEFAULT_JOURNEY_ID);
    setWeekDay(3);
    setTab('home');
    journeyDemoIndex = 0;
    if (toast) {
      toast.classList.remove('is-visible');
      toast.hidden = true;
    }
    inboxItems.forEach((i) => {
      if (i.dataset.skAppInboxItem === 'i1' || i.dataset.skAppInboxItem === 'i4') {
        i.classList.add('is-unread');
      } else {
        i.classList.remove('is-unread');
      }
      i.classList.remove('is-read');
    });
    updateNotifyBadge();
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(btn);
      const tab = btn.dataset.skAppTab as SkTab | undefined;
      if (tab) setTab(tab, true);
    });
  });

  journeyBtns.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(btn);
      const id = btn.dataset.skAppJourney as SkJourneyId | undefined;
      if (id) {
        setJourney(id, true);
        showToast(`Programm: ${getJourney(id).title}`);
        scrollRailToActive();
      }
    });
  });

  programmeBtns.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(btn);
      const id = btn.dataset.skAppProgramme as SkJourneyId | undefined;
      if (id) {
        setJourney(id, true);
        setTab('home', true);
        showToast(`${getJourney(id).title} aktiv`);
        scrollRailToActive();
      }
    });
  });

  weekDays.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(btn);
      const day = Number(btn.dataset.skAppWeekDay);
      if (!Number.isNaN(day)) setWeekDay(day, true);
    });
  });

  planItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(item);
      userPausedDemo = true;
      item.classList.toggle('is-plan-done');
      showToast(item.classList.contains('is-plan-done') ? 'Erledigt' : 'Wieder offen');
    });
  });

  inboxItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(item);
      userPausedDemo = true;
      item.classList.remove('is-unread');
      item.classList.add('is-read');
      updateNotifyBadge();
      showToast('Nachricht geöffnet');
    });
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(btn);
      userPausedDemo = true;
      const labels: Record<string, string> = {
        breathe: 'Atemübung · 2 Min',
        journal: 'Journal geöffnet',
        checkin: 'Check-in gestartet',
      };
      showToast(labels[btn.dataset.skAppQuick ?? ''] ?? 'Aktion');
    });
  });

  miniCards.forEach((card) => {
    card.addEventListener('click', (event) => {
      event.stopPropagation();
      flashPress(card);
      userPausedDemo = true;
      const key = card.dataset.skAppCard;
      if (key === 'unit') openSession();
      if (key === 'message') {
        setTab('inbox', true);
        showToast('Coach-Nachricht');
      }
    });
  });

  root.querySelector<HTMLButtonElement>('[data-sk-app-notify]')?.addEventListener('click', (event) => {
    event.stopPropagation();
    userPausedDemo = true;
    setTab('inbox', true);
    showToast('Benachrichtigungen');
  });

  cta?.addEventListener('click', (event) => {
    event.stopPropagation();
    flashPress(cta);
    openSession();
  });

  root.querySelector<HTMLButtonElement>('[data-sk-app-sheet-close]')?.addEventListener('click', (event) => {
    event.stopPropagation();
    closeSheet();
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) startLive();
      else stopLive();
    },
    { threshold: 0.35, rootMargin: '0px 0px -8% 0px' },
  );
  observer.observe(root);
}

function initAll(): void {
  document.querySelectorAll<HTMLElement>(ROOT_SEL).forEach(initSkAppPhone);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll, { once: true });
} else {
  initAll();
}
