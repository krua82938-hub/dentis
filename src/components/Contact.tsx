'use client';

import { useState, type FormEvent } from 'react';

const fieldClass =
  'w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-slate-600 focus:border-blue-500 outline-none transition-colors font-light';

const labelClass =
  'block text-[10px] uppercase tracking-widest text-slate-400 font-bold';

const services = [
  'Konsultacja stomatologiczna',
  'Stomatologia zachowawcza',
  'Protetyka',
  'Implantologia',
  'Higienizacja',
  'Inne',
];

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    setSending(true);
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: data,
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok === true) {
        form.reset();
        setFeedback('Dziękujemy! Twoje zapytanie zostało wysłane.');
      } else {
        setFeedback(
          result?.error ||
            'Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę.',
        );
      }
    } catch {
      setFeedback('Sprawdź połączenie z internetem i spróbuj ponownie.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="booking" className="bg-[#1A252F] py-32 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2 space-y-8">
            <span className="text-blue-400 text-[10px] tracking-[0.5em] font-bold uppercase">
              Umów wizytę
            </span>

            <h2 className="text-white text-5xl md:text-6xl font-serif leading-tight">
              Zadbaj o swój
              <br />
              uśmiech już
              <br />
              dziś.
            </h2>

            <p className="text-slate-400 text-lg font-light leading-relaxed max-w-md">
              Skontaktuj się z nami i umów wizytę w dogodnym dla Ciebie
              terminie. Nasz zespół odpowie na Twoją wiadomość i pomoże
              dobrać odpowiednią formę leczenia.
            </p>

            <div className="pt-4 text-slate-500 text-sm font-light">
              <p>Odpowiadamy na wiadomości możliwie szybko.</p>
            </div>
          </div>

          <div className="lg:w-1/2 bg-white/5 p-8 md:p-10 backdrop-blur-sm border border-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className={labelClass}>
                    Imię i nazwisko
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jan Kowalski"
                    maxLength={120}
                    required
                    className={fieldClass}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-phone" className={labelClass}>
                    Numer telefonu
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="123 456 789"
                    maxLength={30}
                    required
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className={labelClass}>
                  Adres e-mail
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jan@example.com"
                  maxLength={254}
                  required
                  className={fieldClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-service" className={labelClass}>
                  Wybierz usługę
                </label>
                <select
                  id="contact-service"
                  name="service"
                  defaultValue=""
                  required
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" disabled className="bg-[#1A252F]">
                    Wybierz usługę
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service} className="bg-[#1A252F]">
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className={labelClass}>
                  Wiadomość
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={3000}
                  placeholder="Napisz, w czym możemy Ci pomóc..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-white text-black py-5 text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-blue-500 hover:text-white transition-all duration-500 mt-4 disabled:opacity-60 disabled:cursor-wait"
              >
                {sending ? 'Wysyłanie…' : 'Wyślij zapytanie'}
              </button>

              <p role="status" className="text-sm text-white empty:hidden">
                {feedback}
              </p>

              <p className="text-[10px] text-slate-500 leading-relaxed">
                Wysyłając formularz, wyrażasz zgodę na kontakt w celu
                odpowiedzi na przesłane zapytanie.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}