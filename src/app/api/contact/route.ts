import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const services = new Set([
  'Konsultacja stomatologiczna',
  'Stomatologia zachowawcza',
  'Protetyka',
  'Implantologia',
  'Higienizacja',
  'Inne',
]);

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);

  function readField(key: string) {
    const value = form?.get(key);
    return typeof value === 'string' ? value.trim() : '';
  }

  const name = readField('name');
  const phone = readField('phone');
  const email = readField('email');
  const service = readField('service');
  const message = readField('message');

  if (!name || name.length > 120) {
    return Response.json(
      { error: 'Podaj imię i nazwisko.' },
      { status: 400 },
    );
  }

  const phoneDigits = phone.replace(/\D/g, '');

  if (
    phone.length > 30 ||
    !/^\+?[\d ()-]+$/.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    return Response.json(
      { error: 'Sprawdź numer telefonu.' },
      { status: 400 },
    );
  }

  const emailPattern = /^[^\s@<>,;:()"]+@[^\s@<>,;:()"]+\.[^\s@<>,;:()"]+$/;

  if (email.length > 254 || !emailPattern.test(email)) {
    return Response.json(
      { error: 'Podaj poprawny adres e-mail do odpowiedzi.' },
      { status: 400 },
    );
  }

  if (!services.has(service) || message.length > 3000) {
    return Response.json(
      { error: 'Wybierz usługę i ogranicz wiadomość do 3000 znaków.' },
      { status: 400 },
    );
  }

  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  const recipients = (process.env.CONTACT_TO ?? '')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean);

  if (!user || !pass || recipients.length === 0) {
    console.error('Brak ustawień poczty dla formularza kontaktowego.');
    return Response.json(
      { error: 'Wysyłka jest chwilowo niedostępna.' },
      { status: 503 },
    );
  }

  const mailer = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });

  try {
    const result = await mailer.sendMail({
      from: { name: 'Dental Centrum – formularz', address: user },
      to: recipients,
      replyTo: { name: '', address: email },
      subject: `Zapytanie ze strony – ${service}`,
      text: [
        `Imię i nazwisko: ${name}`,
        `Telefon: ${phone}`,
        `E-mail pacjenta: ${email}`,
        `Usługa: ${service}`,
        '',
        'Wiadomość:',
        message || '(brak dodatkowej wiadomości)',
      ].join('\n'),
    });

    if (result.rejected.length > 0) {
      console.error('Serwer pocztowy odrzucił część adresów z CONTACT_TO.');
    }

    return Response.json({ ok: true });
  } catch (error) {
    const code =
      error instanceof Error && 'code' in error ? error.code : 'UNKNOWN';

    console.error('Błąd wysyłki formularza:', code);

    return Response.json(
      { error: 'Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę.' },
      { status: 502 },
    );
  }
}