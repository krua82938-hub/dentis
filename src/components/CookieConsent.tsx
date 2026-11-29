'use client';

import Link from 'next/link';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

type Choice = 'accepted' | 'rejected';

type ConsentContextValue = {
  choice: Choice | null;
  openSettings: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

const storageKey = 'dentalcentrum-map-consent-v1';

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch {
    return null;
  }
}

function useCookieConsent() {
  const context = useContext(ConsentContext);

  if (!context) {
    throw new Error('Umieść komponent wewnątrz CookieConsentProvider.');
  }

  return context;
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setChoice(readChoice());
    setReady(true);

    function syncChoice(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) {
        setChoice(readChoice());
      }
    }

    window.addEventListener('storage', syncChoice);
    return () => window.removeEventListener('storage', syncChoice);
  }, []);

  function saveChoice(value: Choice) {
    try {
      window.localStorage.setItem(storageKey, value);
    } catch {
      // Gdy przeglądarka blokuje zapis, wybór działa w bieżącej sesji strony.
    }

    setChoice(value);
    setSettingsOpen(false);
  }

  const showBanner = ready && (choice === null || settingsOpen);

  const buttonClass =
    'min-h-11 rounded-sm border border-slate-400 bg-white px-4 py-2.5 ' +
    'text-sm font-semibold text-slate-900 transition-colors ' +
    'hover:border-blue-700 hover:text-blue-700 ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
    'focus-visible:outline-blue-700';

  return (
    <ConsentContext.Provider
      value={{ choice, openSettings: () => setSettingsOpen(true) }}
    >
      {children}

      {showBanner && (
        <section
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-description"
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-h-[80dvh] max-w-4xl overflow-y-auto rounded-md border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_8px_40px_rgba(15,23,42,0.18)] sm:inset-x-6 sm:bottom-5 sm:p-6 print:hidden"
        >
          <h2
            id="cookie-banner-title"
            className="font-serif text-2xl leading-tight"
          >
            Ustawienia cookies
          </h2>

          <p
            id="cookie-banner-description"
            className="mt-2 max-w-3xl text-sm leading-6 text-slate-600"
          >
            Czy chcesz włączyć mapę Google na stronie kontaktu?
            Po jej włączeniu przeglądarka połączy się z Google, które
            otrzyma Twój adres IP i może korzystać z plików cookies.
            Bez mapy nadal możesz wysłać formularz i sprawdzić adres gabinetu.
          </p>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => saveChoice('accepted')}
              className={buttonClass}
            >
              Akceptuję cookies
            </button>

            <button
              type="button"
              onClick={() => saveChoice('rejected')}
              className={buttonClass}
            >
              Odrzucam opcjonalne
            </button>

            <Link
              href="/polityka-prywatnosci"
              className="py-2 text-center text-sm text-blue-700 underline underline-offset-4 sm:ml-2"
            >
              Polityka prywatności i cookies
            </Link>
          </div>
        </section>
      )}
    </ConsentContext.Provider>
  );
}

export function CookieSettingsButton() {
  const { openSettings } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openSettings}
      className="py-1.5 text-xs text-slate-600 underline-offset-4 transition-colors hover:text-blue-700 hover:underline focus-visible:underline"
    >
      Ustawienia cookies
    </button>
  );
}

export function GoogleMapConsent({ children }: { children: ReactNode }) {
  const { choice, openSettings } = useCookieConsent();

  if (choice === 'accepted') {
    return <>{children}</>;
  }

  return (
    <div className="flex h-full min-h-64 flex-col items-center justify-center gap-3 bg-slate-50 px-6 py-8 text-center text-slate-900">
      <p className="font-serif text-2xl">Dental Centrum</p>

      <p className="text-sm text-slate-600">
        ul. Inżynierska 19, 80-298 Gdańsk
      </p>

      <a
        href="https://www.google.com/maps/search/?api=1&query=Dental+Centrum+Inżynierska+19+Gdańsk"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-blue-700 underline underline-offset-4"
      >
        Wyznacz trasę w Mapach Google ↗
      </a>

      <button
        type="button"
        onClick={openSettings}
        className="mt-1 rounded-sm border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:border-blue-700 hover:text-blue-700"
      >
        Ustaw zgodę na wyświetlanie mapy
      </button>
    </div>
  );
}