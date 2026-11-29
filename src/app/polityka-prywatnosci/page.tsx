import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Polityka prywatności i cookies | Dental Centrum Gdańsk',
  description:
    'Dowiedz się, jak Dental Centrum w Gdańsku korzysta z danych przesyłanych przez formularze, jak działa mapa Google i jak skorzystać ze swoich praw.',
};

export default function PolitykaPrywatnosciPage() {
  return (
 <main className="bg-white text-slate-900">
  <div
    aria-hidden="true"
    className="h-32 bg-[#192630] md:h-36"
  />

  <article className="mx-auto max-w-3xl px-6 pb-16 pt-8 lg:px-8 lg:pb-24">
        <header className="border-b border-slate-200 pb-7">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Polityka prywatności i cookies
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-700">
            Tutaj dowiesz się, jak korzystamy z Twoich danych, gdy odwiedzasz
            stronę dentalcentrum.net, prosisz o kontakt w sprawie wizyty lub
            wysyłasz zapytanie do pracowni protetycznej.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Data aktualizacji: 29 listopada 2026 r.
          </p>
        </header>

        <div className="mt-8 space-y-9 text-base leading-7 text-slate-700 [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-blue-900 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:text-slate-950 [&_p+p]:mt-3">
          <section>
            <h2>1. Kto odpowiada za Twoje dane?</h2>

            <p>
              Współadministratorami danych przetwarzanych w związku z obsługą
              serwisu są Rafał Rachubka, Stanisław Rachubka i Aleksandra
              Rachubka, wspólnicy RR Pracownia Protetyczna s.c., prowadzący
              placówkę Dental Centrum przy ul. Inżynierskiej 19,
              80-298 Gdańsk. NIP spółki: 9570582618, REGON: 191349705.
            </p>

            <p>
              W sprawach dotyczących prywatności, w tym w celu uzyskania
              kopii danych lub zgłoszenia sprzeciwu, możesz skorzystać
              ze wspólnego punktu kontaktowego:
            </p>

            <address className="mt-4 border-l-2 border-blue-700 pl-4 not-italic">
              <strong className="text-slate-950">Dental Centrum</strong>
              <br />
              ul. Inżynierska 19, 80-298 Gdańsk
              <br />
              E-mail:{' '}
              <a href="mailto:rrachubka@gmail.com">rrachubka@gmail.com</a>
              <br />
              Telefon: <a href="tel:+48883000830">+48 883 000 830</a>
            </address>

            <p className="mt-4">
              Jedna wiadomość wystarczy, aby zgłosić sprawę dotyczącą
              serwisu. Możesz także wykonywać swoje prawa wobec każdego
              ze współadministratorów osobno.
            </p>
          </section>

          <section>
            <h2>2. Jakie dane otrzymujemy?</h2>

            <p>
              Formularz na stronie głównej pozwala podać imię i nazwisko,
              numer telefonu, wybraną usługę oraz wiadomość. W zakładce
              „Kontakt” możesz także podać adres e-mail i wybrać temat
              zapytania. Otrzymujemy treść przesłanego zgłoszenia i dane,
              które w nim wpiszesz. Jeśli piszesz w imieniu gabinetu
              lub pracowni, mogą to być również nazwa firmy, stanowisko
              i służbowe dane kontaktowe.
            </p>

            <p>
              Samodzielnie decydujesz, czy chcesz skorzystać z formularza.
              Podanie danych oznaczonych jako wymagane jest potrzebne
              do wysłania zgłoszenia. Abyśmy mogli odpowiedzieć, potrzebujemy
              działającego numeru telefonu lub adresu e-mail, odpowiednio
              do wybranego sposobu kontaktu.
            </p>

            <p>
              Do prośby o oddzwonienie wystarczą dane kontaktowe i krótka
              informacja o sprawie. Prosimy, aby nie wpisywać w formularzu
              numeru PESEL, szczegółowej historii choroby ani danych
              medycznych innych osób. Jeśli potrzebujesz przekazać zdjęcie
              RTG, wyniki badań lub dokumentację pacjenta, zadzwoń
              do recepcji, aby ustalić sposób przekazania materiałów.
            </p>
          </section>

          <section>
            <h2>3. Po co przetwarzamy dane i jak długo je przechowujemy?</h2>

            <dl className="space-y-5">
              <div>
                <dt className="font-semibold text-slate-950">
                  Odpowiedź na pytanie
                </dt>
                <dd className="mt-1">
                  Jeśli pytasz o godziny pracy, ofertę, ceny lub inną
                  sprawę organizacyjną, wykorzystujemy dane, aby przeczytać
                  wiadomość i udzielić odpowiedzi. Podstawą jest nasz
                  prawnie uzasadniony interes polegający na obsłudze
                  korespondencji (art. 6 ust. 1 lit. f RODO). Danych
                  potrzebujemy do zakończenia sprawy i związanej z nią
                  wymiany wiadomości.
                </dd>
              </div>

              <div>
                <dt className="font-semibold text-slate-950">
                  Ustalenie terminu wizyty
                </dt>
                <dd className="mt-1">
                  Gdy prosisz o umówienie własnej wizyty, korzystamy
                  z danych, aby skontaktować się z Tobą i uzgodnić termin.
                  Podstawą jest podjęcie działań na Twoje żądanie przed
                  zawarciem umowy o świadczenie usługi (art. 6 ust. 1
                  lit. b RODO). Jeśli do wizyty nie dojdzie, dane
                  wykorzystujemy do zakończenia ustaleń. Jeżeli wizyta
                  zostanie umówiona, dane potrzebne do jej organizacji
                  wykorzystujemy również do jej obsługi.
                </dd>
              </div>

              <div>
                <dt className="font-semibold text-slate-950">
                  Współpraca z gabinetami i pracowniami
                </dt>
                <dd className="mt-1">
                  Jeśli we własnym imieniu prosisz o ofertę lub ustalenie
                  warunków współpracy, podstawą jest art. 6 ust. 1 lit. b
                  RODO. Jeśli reprezentujesz inną firmę, podstawą jest nasz
                  prawnie uzasadniony interes w prowadzeniu kontaktu
                  z jej przedstawicielem (art. 6 ust. 1 lit. f RODO).
                  Danych używamy przez czas rozmów, a w razie nawiązania
                  współpracy – przez czas potrzebny do jej obsługi.
                </dd>
              </div>

              <div>
                <dt className="font-semibold text-slate-950">
                  Organizacja opieki i dokumentacja medyczna
                </dt>
                <dd className="mt-1">
                  Jeżeli przy organizacji lub udzielaniu świadczenia
                  konieczne jest przetwarzanie danych o zdrowiu, podstawą
                  dotyczącą tej kategorii danych jest art. 9 ust. 2 lit. h
                  RODO, z zachowaniem poufności wymaganej przez art. 9
                  ust. 3 RODO. Dane, które wchodzą do dokumentacji
                  medycznej, przechowujemy przez okres wynikający
                  z przepisów o prawach pacjenta, właściwy dla danego
                  rodzaju dokumentacji. Samo wysłanie pytania o ofertę
                  lub cenę nie oznacza założenia dokumentacji medycznej.
                </dd>
              </div>

              <div>
                <dt className="font-semibold text-slate-950">
                  Bezpieczne działanie strony
                </dt>
                <dd className="mt-1">
                  Wyświetlenie strony wymaga połączenia przeglądarki
                  z serwerem i przekazania m.in. adresu IP oraz informacji
                  o żądanym zasobie. Dane techniczne związane z żądaniem
                  mogą być rejestrowane w logach hostingu. Służą dostarczeniu
                  strony, rozpoznawaniu błędów i ochronie przed nadużyciami.
                  Podstawą jest nasz prawnie uzasadniony interes
                  w zapewnieniu dostępności i bezpieczeństwa serwisu
                  (art. 6 ust. 1 lit. f RODO). Czas ich wykorzystania zależy
                  od cyklu przechowywania logów i od tego, czy konkretny
                  zapis jest potrzebny do wyjaśnienia awarii lub incydentu.
                </dd>
              </div>

              <div>
                <dt className="font-semibold text-slate-950">
                  Wyjaśnienie sporu i ochrona roszczeń
                </dt>
                <dd className="mt-1">
                  Gdy konkretna wiadomość jest potrzebna do ustalenia,
                  dochodzenia lub obrony roszczenia, możemy zachować ją
                  w tym celu na podstawie art. 6 ust. 1 lit. f RODO.
                  Okres zależy od terminu przedawnienia danego roszczenia,
                  a jeśli wszczęto postępowanie – również od czasu
                  potrzebnego do jego zakończenia. W przypadku niezbędnych
                  do tego danych o zdrowiu zastosowanie ma także art. 9
                  ust. 2 lit. f RODO.
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h2>4. Kto może otrzymać dane?</h2>

            <p>
              Wiadomości są przeznaczone dla osób obsługujących sprawę
              w Dental Centrum. W zakresie potrzebnym do działania serwisu
              i korespondencji dane mogą otrzymać również dostawcy hostingu,
              obsługi technicznej formularzy, poczty elektronicznej
              oraz wsparcia informatycznego.
            </p>

            <p>
              Strona jest udostępniana za pośrednictwem infrastruktury
              Vercel. Do kontaktu e-mail Dental Centrum udostępnia skrzynkę
              w usłudze Gmail firmy Google. Jeżeli przepis prawa wymaga
              udostępnienia określonych danych uprawnionemu organowi,
              przekazujemy je w wymaganym zakresie.
            </p>
          </section>

          <section>
            <h2>5. Czy dane mogą trafić poza Europejski Obszar Gospodarczy?</h2>

            <p>
              Korzystanie z infrastruktury Vercel i usług Google może
              wiązać się z przetwarzaniem danych poza Europejskim Obszarem
              Gospodarczym, w szczególności w Stanach Zjednoczonych.
              W zależności od odbiorcy i zakresu usługi podstawą przekazania
              może być decyzja Komisji Europejskiej stwierdzająca odpowiedni
              stopień ochrony, w tym dla amerykańskiego odbiorcy objętego
              programem EU–US Data Privacy Framework, lub standardowe
              klauzule umowne przyjęte przez Komisję Europejską.
            </p>

            <p>
              Informacje o zabezpieczeniach znajdziesz w{' '}
              <a href="https://vercel.com/legal/dpa">
                warunkach przetwarzania danych Vercel
              </a>{' '}
              oraz w opisie{' '}
              <a href="https://policies.google.com/privacy/frameworks?hl=pl">
                zasad przekazywania danych przez Google
              </a>
              . Aby uzyskać informację o zabezpieczeniu dotyczącym Twoich
              danych lub jego kopię, możesz też skorzystać z kontaktu
              podanego w punkcie 1.
            </p>
          </section>

          <section>
            <h2>6. Cookies, mapa dojazdu i link do Facebooka</h2>

            <p>
              Cookies to niewielkie pliki zapisywane w przeglądarce.
              W jej ustawieniach możesz sprawdzić dane zapisane przez
              poszczególne witryny, usunąć je lub ograniczyć zapisywanie
              plików pochodzących z innych serwisów.
            </p>

            <p>
              <strong>Mapa dojazdu.</strong> W zakładce „Kontakt” znajduje
              się osadzona mapa Google Maps. Gdy mapa się ładuje,
              przeglądarka nawiązuje połączenie z Google, aby pobrać jej
              zawartość. Google otrzymuje wtedy m.in. adres IP i informacje
              techniczne o przeglądarce. W zależności od ustawień
              przeglądarki i konta Google usługa może korzystać z cookies
              lub innych identyfikatorów. Szczegóły dotyczące ich działania
              i czasu przechowywania opisuje Google w{' '}
              <a href="https://policies.google.com/technologies/cookies?hl=pl">
                informacji o wykorzystywaniu plików cookie
              </a>
              .
            </p>

            <p>
              <strong>Linki zewnętrzne.</strong> Wybranie „Wyznacz trasę”
              otwiera serwis Google Maps. Wybranie odsyłacza do Facebooka
              przenosi Cię do serwisu prowadzonego przez Meta. Po przejściu
              do tych serwisów ich dostawcy przetwarzają dane zgodnie
              z własnymi zasadami prywatności.
            </p>
          </section>

          <section>
            <h2>7. Jakie masz prawa?</h2>

            <p>
              Możesz zapytać, czy przetwarzamy Twoje dane, uzyskać do nich
              dostęp i otrzymać ich kopię. Możesz też żądać poprawienia
              danych nieprawidłowych lub uzupełnienia danych niekompletnych.
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Usunięcie lub ograniczenie przetwarzania.</strong>{' '}
                Możesz tego zażądać w przypadkach przewidzianych przez
                RODO. Obowiązek przechowywania dokumentacji medycznej może
                ograniczać możliwość jej usunięcia.
              </li>
              <li>
                <strong>Sprzeciw.</strong> Jeśli korzystamy z danych
                na podstawie prawnie uzasadnionego interesu, możesz wnieść
                sprzeciw z przyczyn związanych z Twoją szczególną sytuacją.
                Po jego otrzymaniu zakończymy takie przetwarzanie, chyba że
                zachodzą nadrzędne, prawnie uzasadnione podstawy albo dane
                są potrzebne do ustalenia, dochodzenia lub obrony roszczeń.
              </li>
              <li>
                <strong>Przenoszenie danych.</strong> Prawo to dotyczy
                danych dostarczonych przez Ciebie, przetwarzanych w sposób
                zautomatyzowany na podstawie zgody lub umowy. Możesz
                otrzymać je w formacie nadającym się do odczytu maszynowego.
              </li>
              <li>
                <strong>Wycofanie zgody.</strong> Jeśli dane przetwarzane są
                na podstawie zgody, możesz ją wycofać w dowolnym momencie.
                Nie wpływa to na zgodność z prawem wcześniejszego
                przetwarzania.
              </li>
              <li>
                <strong>Skarga.</strong> Jeśli uważasz, że Twoje dane są
                przetwarzane z naruszeniem prawa, możesz wnieść skargę do
                Prezesa Urzędu Ochrony Danych Osobowych. Informacje
                o sposobach składania skarg są dostępne na stronie{' '}
                <a href="https://uodo.gov.pl/">uodo.gov.pl</a>.
              </li>
            </ul>

            <p className="mt-4">
              Aby skorzystać ze swoich praw, napisz na{' '}
              <a href="mailto:rrachubka@gmail.com">rrachubka@gmail.com</a>{' '}
              lub na adres pocztowy gabinetu. Wystarczy opisać sprawę
              i wskazać, którego kontaktu z Dental Centrum dotyczy.
              Prosimy, aby do pierwszej wiadomości nie dołączać skanu
              dokumentu tożsamości.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}