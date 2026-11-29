import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Regulamin formularzy | Dental Centrum Gdańsk',
  description:
    'Zasady korzystania z formularzy Dental Centrum w Gdańsku, kontakt z recepcją, potwierdzenie wizyty i zgłaszanie problemów.',
};

export default function RegulaminFormularzyPage() {
  return (
    <main className="bg-white text-slate-900">
      <div aria-hidden="true" className="h-32 bg-[#192630] md:h-36" />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-8 lg:px-8 lg:pb-24">
        <header className="border-b border-slate-200 pb-7">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Regulamin formularzy
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-700">
            Za pomocą formularzy na stronie dentalcentrum.net możesz poprosić
            recepcję o kontakt w sprawie wizyty, zadać pytanie o usługi
            gabinetu lub napisać w sprawie współpracy protetycznej.
            Korzystanie z formularzy jest bezpłatne i nie wymaga konta.
          </p>
        </header>

        <div className="mt-8 space-y-9 text-base leading-7 text-slate-700 [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-blue-900 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:text-slate-950 [&_p+p]:mt-3">
          <section>
            <h2>1. Kto udostępnia formularze?</h2>

            <p>
              Usługę przesyłania zapytań drogą elektroniczną świadczą
              Rafał Rachubka, Stanisław Rachubka i Aleksandra Rachubka,
              prowadzący wspólnie działalność pod nazwą RR Pracownia
              Protetyczna s.c. Placówka działa pod nazwą Dental Centrum.
            </p>

            <address className="mt-4 border-l-2 border-blue-700 pl-4 not-italic">
              <strong className="text-slate-950">Dental Centrum</strong>
              <br />
              ul. Inżynierska 19, 80-298 Gdańsk
              <br />
              NIP: 9570582618 · REGON: 191349705
              <br />
              E-mail:{' '}
              <a href="mailto:rrachubka@gmail.com">rrachubka@gmail.com</a>
              <br />
              Telefon:{' '}
              <a href="tel:+48883000830">+48 883 000 830</a>
              {' lub '}
              <a href="tel:+48583019780">58 301 97 80</a>
            </address>
          </section>

          <section>
            <h2>2. Jak wysłać wiadomość?</h2>

            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Otwórz formularz na stronie głównej lub w zakładce{' '}
                <Link href="/kontakt">Kontakt</Link>.
              </li>
              <li>
                Wypełnij pola wymagane przez formularz. Sprawdź numer
                telefonu i adres e-mail, jeśli go podajesz. Z tych danych
                skorzystamy, aby odpowiedzieć na Twoje zgłoszenie.
              </li>
              <li>
                Wybierz temat lub usługę i krótko opisz, w jakiej sprawie
                prosisz o kontakt.
              </li>
              <li>
                Użyj przycisku wysyłki i poczekaj na komunikat formularza.
                Jeśli pojawi się błąd, możesz spróbować ponownie lub
                skontaktować się z recepcją telefonicznie.
              </li>
            </ol>

            <p className="mt-4">
              Przed wysłaniem możesz poprawić treść, usunąć ją lub zamknąć
              stronę. Jeżeli pomyłkę zauważysz po wysłaniu wiadomości,
              zadzwoń lub napisz do recepcji i wskaż, co chcesz poprawić.
            </p>
          </section>

          <section>
            <h2>3. Kiedy wizyta jest umówiona?</h2>

            <p>
              <strong>
                Termin wizyty jest ustalony po potwierdzeniu przez recepcję
                konkretnego dnia i godziny.
              </strong>{' '}
              Komunikat o wysłaniu formularza dotyczy przekazania
              wiadomości. Wybranie usługi lub wpisanie preferowanego terminu
              jest prośbą o kontakt i sprawdzenie dostępności.
            </p>

            <p>
              Jeżeli chcesz zmienić lub odwołać bliską terminowo wizytę,
              zadzwoń do recepcji pod numer{' '}
              <a href="tel:+48883000830">+48 883 000 830</a>, aby uzgodnić
              zmianę bezpośrednio z pracownikiem gabinetu.
            </p>
          </section>

          <section>
            <h2>4. Warunki techniczne i czas trwania usługi</h2>

            <p>
              Do skorzystania z formularza potrzebujesz urządzenia
              z dostępem do internetu i aktualnej przeglądarki
              z włączoną obsługą JavaScript. Aby otrzymać odpowiedź,
              potrzebujesz również dostępu do podanego numeru telefonu
              lub skrzynki e-mail.
            </p>

            <p>
              Umowa o jednorazową usługę elektroniczną zostaje zawarta,
              gdy na Twoje żądanie rozpoczyna się przesyłanie wypełnionego
              formularza. Usługa kończy się z chwilą przekazania zgłoszenia
              do systemu Dental Centrum. Każdą kolejną wiadomość możesz
              wysłać osobno. Wysłanie zapytania nie zobowiązuje Cię
              do zakupu usługi ani rozpoczęcia leczenia.
            </p>
          </section>

          <section>
            <h2>5. Co można wpisać w formularzu?</h2>

            <p>
              Podawaj dane potrzebne do obsługi sprawy. Przy prośbie
              o oddzwonienie wystarczy krótka wiadomość, np. „Proszę
              o kontakt w sprawie terminu konsultacji protetycznej”.
              Formularz służy do kontaktu organizacyjnego. Diagnozę
              i zalecenia dotyczące leczenia omawia się z personelem
              medycznym w ramach konsultacji.
            </p>

            <p>
              Prosimy nie wpisywać numeru PESEL, wyników badań,
              szczegółowej historii choroby ani danych medycznych innych
              osób. Dotyczy to również zapytań od gabinetów i pracowni.
              Sposób przekazania dokumentacji lub zdjęć RTG ustal wcześniej
              z recepcją.
            </p>

            <p>
              Zabronione jest przesyłanie treści bezprawnych, w tym gróźb,
              treści naruszających prawa innych osób oraz danych, których
              nie masz prawa ujawniać. Zabronione jest również rozsyłanie
              spamu i podejmowanie działań zakłócających działanie formularzy.
            </p>
          </section>

          <section>
            <h2>6. Jak złożyć reklamację?</h2>

            <p>
              Reklamację dotyczącą działania formularza możesz wysłać
              e-mailem na{' '}
              <a href="mailto:rrachubka@gmail.com">rrachubka@gmail.com</a>,
              przesłać pocztą lub złożyć w recepcji pod adresem
              ul. Inżynierska 19, 80-298 Gdańsk. Możesz więc zgłosić
              problem także wtedy, gdy sam formularz nie działa.
            </p>

            <p>
              Opisz, co się wydarzyło, i podaj dane umożliwiające odpowiedź.
              Jeśli pamiętasz przybliżoną datę zdarzenia, podstronę lub
              treść komunikatu błędu, dołącz te informacje. Pomogą nam
              odnaleźć przyczynę. Złożenie reklamacji jest bezpłatne.
            </p>

            <p>
              Odpowiedzi udzielimy w ciągu 14 dni od otrzymania reklamacji.
              Prześlemy ją e-mailem lub na papierze, stosownie do wskazanego
              sposobu kontaktu.
            </p>
          </section>

          <section>
            <h2>7. Prywatność i dostęp do regulaminu</h2>

            <p>
              Informacje o tym, kto otrzymuje dane z formularzy, w jakich
              celach są wykorzystywane, jak długo są przechowywane i jak
              skorzystać ze swoich praw, znajdziesz w{' '}
              <Link href="/polityka-prywatnosci">
                Polityce prywatności i cookies
              </Link>.
            </p>

            <p>
              Regulamin jest dostępny bezpłatnie pod adresem
              dentalcentrum.net/regulamin-formularzy. Możesz go zapisać
              lub wydrukować za pomocą funkcji przeglądarki. Do danego
              zgłoszenia stosuje się wersję obowiązującą w chwili jego
              wysłania.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}