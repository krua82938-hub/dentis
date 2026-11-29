import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Standardy ochrony małoletnich | Dental Centrum Gdańsk',
  description:
    'Zasady bezpiecznej wizyty dziecka w Dental Centrum w Gdańsku. Informacje dla dzieci, rodziców, opiekunów i personelu oraz sposoby zgłaszania obaw.',
};

export default function StandardyOchronyMaloletnichPage() {
  return (
    <main className="bg-white text-slate-900">
      <div
        aria-hidden="true"
        className="h-32 bg-[#192630] md:h-36 print:hidden"
      />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-8 lg:px-8 lg:pb-24 print:max-w-none print:p-0">
        <header className="border-b border-slate-200 pb-7">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Standardy ochrony małoletnich
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-700">
            Zasady bezpiecznej wizyty dzieci i młodzieży w Dental Centrum
            przy ul. Inżynierskiej 19 w Gdańsku.
          </p>

          <nav
            aria-label="Przejdź do części standardów"
            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-blue-700 underline underline-offset-4 print:hidden"
          >
            <a href="#dla-dzieci">Wersja dla dzieci</a>
            <a href="#jak-zglosic">Jak zgłosić problem</a>
            <a href="#pelna-wersja">Pełna wersja standardów</a>
          </nav>
        </header>

        <section
          id="dla-dzieci"
          aria-labelledby="tytul-dla-dzieci"
          className="mt-8 scroll-mt-6 rounded-sm bg-slate-50 p-5 sm:p-7 print:border print:border-slate-200"
        >
          <h2
            id="tytul-dla-dzieci"
            className="font-serif text-3xl leading-tight text-slate-950"
          >
            Twoja wizyta – wersja dla dzieci
          </h2>

          <ul className="mt-5 space-y-4 text-base leading-7 text-slate-700">
            <li>
              <strong>Możesz pytać.</strong> Zanim dentysta zacznie, powie Ci,
              co chce zrobić. Jeśli czegoś nie rozumiesz, możesz powiedzieć:
              „Pokaż mi” albo „Wyjaśnij mi to jeszcze raz”.
            </li>
            <li>
              <strong>Możesz pokazać, że potrzebujesz przerwy.</strong>{' '}
              Przed badaniem możecie ustalić znak, na przykład podniesienie
              ręki. Kiedy go pokażesz, dentysta przerwie, gdy tylko będzie
              można bezpiecznie odłożyć narzędzia.
            </li>
            <li>
              <strong>Możesz powiedzieć, że boli albo że się boisz.</strong>{' '}
              Dorośli powinni Cię wysłuchać. Możesz poprosić, żeby podczas
              wizyty była przy Tobie bliska osoba.
            </li>
            <li>
              <strong>Twoje ciało i Twoja prywatność są ważne.</strong>{' '}
              Osoba, która Cię bada, powinna wyjaśnić, po co potrzebny
              jest dotyk. Nikt nie może Cię wyśmiewać, straszyć ani
              prosić o zachowanie w tajemnicy czegoś, co Cię niepokoi.
            </li>
            <li>
              <strong>Jeśli ktoś Cię krzywdzi, możesz nam powiedzieć.</strong>{' '}
              Możesz podejść do dentysty, asystentki lub osoby w recepcji
              i powiedzieć: „Chcę porozmawiać bez innych osób”.
              Jeśli trudno Ci mówić, możesz napisać albo pokazać, co się
              stało. Możesz wybrać innego dorosłego niż osoba, której
              dotyczy sprawa.
            </li>
            <li>
              <strong>To nie Twoja wina.</strong> Nie musisz niczego
              udowadniać. Dorosły wyjaśni Ci, co zrobi dalej i komu trzeba
              powiedzieć, żeby Ci pomóc.
            </li>
          </ul>
        </section>

        <section
          id="jak-zglosic"
          aria-labelledby="tytul-zgloszenie"
          className="mt-8 scroll-mt-6 border-l-2 border-blue-700 pl-5 text-base leading-7 text-slate-700"
        >
          <h2
            id="tytul-zgloszenie"
            className="mb-3 font-serif text-2xl text-slate-950"
          >
            Jak zgłosić problem?
          </h2>

          <p>
            Dziecko, rodzic, opiekun lub świadek może porozmawiać z dowolnym
            pracownikiem Dental Centrum. W recepcji można poprosić o rozmowę
            na osobności z kierownikiem placówki. Wystarczy powiedzieć:
            „Chodzi o bezpieczeństwo dziecka”.
          </p>

          <address className="mt-3 not-italic">
            Dental Centrum, ul. Inżynierska 19, 80-298 Gdańsk
            <br />
            Telefon:{' '}
            <a
              href="tel:+48883000830"
              className="text-blue-700 underline underline-offset-4"
            >
              +48 883 000 830
            </a>
            <br />
            E-mail:{' '}
            <a
              href="mailto:rrachubka@gmail.com"
              className="break-words text-blue-700 underline underline-offset-4"
            >
              rrachubka@gmail.com
            </a>
          </address>

          <p className="mt-3">
            E-mailem możesz poprosić o kontakt, podając bezpieczny sposób
            odpowiedzi. Szczegóły dotyczące dziecka możesz przekazać
            podczas rozmowy.
          </p>

          <p className="mt-3 font-semibold text-slate-950">
            Gdy komuś grozi bezpośrednie niebezpieczeństwo, dzwoń pod{' '}
            <a href="tel:112" className="text-blue-700 underline">
              112
            </a>
            . W pilnej sprawie nie czekaj na odpowiedź gabinetu.
          </p>
        </section>

        <div
          id="pelna-wersja"
          className="mt-10 scroll-mt-6 space-y-8 border-t border-slate-200 pt-8 text-base leading-7 text-slate-700 print:break-before-page [&_h3]:mb-3 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:leading-tight [&_h3]:text-slate-950 [&_p+p]:mt-3"
        >
          <h2 className="font-serif text-3xl text-slate-950">
            Pełna wersja standardów
          </h2>

          <section>
            <h3>1. Kogo chronią standardy i kogo obowiązują?</h3>

            <p>
              Standardy chronią każdą osobę poniżej 18. roku życia, która
              przebywa w placówce jako pacjent lub osoba towarzysząca.
              Obowiązują wszystkich, którzy podczas pracy mogą mieć kontakt
              z dzieckiem, w tym lekarzy, asystentki, higienistki, recepcję,
              personel pomocniczy, współpracowników, praktykantów
              i wolontariuszy.
            </p>

            <p>
              Przed dopuszczeniem osoby do pracy lub działalności objętej
              obowiązkiem weryfikacji kierownik placówki przeprowadza
              sprawdzenia i uzyskuje dokumenty wymagane przez art. 21
              ustawy o przeciwdziałaniu zagrożeniom przestępczością na tle
              seksualnym i ochronie małoletnich. Potwierdzenie weryfikacji
              przechowuje w dokumentacji właściwej dla danej osoby.
            </p>
          </section>

          <section>
            <h3>2. Bezpieczne badanie i leczenie</h3>

            <p>
              Osoba prowadząca wizytę przedstawia się dziecku i wyjaśnia,
              co będzie robić. Zwraca się bezpośrednio do dziecka, daje mu
              czas na odpowiedź i uwzględnia jego zdanie stosownie do wieku
              i dojrzałości. Przed rozpoczęciem czynności wyjaśnia potrzebę
              dotyku i uzgadnia z dzieckiem sposób sygnalizowania bólu
              lub potrzeby przerwy, także wtedy, gdy dziecko nie może mówić
              podczas zabiegu.
            </p>

            <p>
              Personel uzyskuje zgodę na świadczenie zgodnie z przepisami
              o prawach pacjenta. Co do zasady po ukończeniu 16 lat potrzebna
              jest zarówno zgoda pacjenta, jak i jego przedstawiciela
              ustawowego. W przypadku sprzeciwu lub rozbieżności stanowisk
              lekarz postępuje według właściwej procedury prawnej.
              Dziecku młodszemu również przysługuje zrozumiała informacja
              i możliwość wyrażenia własnego zdania.
            </p>

            <p>
              Personel respektuje prawo pacjenta do obecności osoby bliskiej.
              Jeżeli zachodzi ustawowa przyczyna odmowy jej obecności,
              osoba udzielająca świadczenia wyjaśnia powód i odnotowuje
              odmowę w dokumentacji medycznej. Rozmowy o zdrowiu dziecka
              prowadzi się z poszanowaniem prywatności, poza zasięgiem
              słuchu osób postronnych.
            </p>

            <p>
              Sposób wizyty dostosowuje się do potrzeb dziecka, w tym
              niepełnosprawności, nadwrażliwości sensorycznej, trudności
              w komunikacji lub rozumieniu języka. Personel pyta dziecko
              i opiekuna, co pomaga dziecku podczas badania. Może pokazać
              narzędzie przed użyciem, podzielić wyjaśnienie na krótkie
              etapy albo umożliwić komunikację gestem, pismem lub za pomocą
              urządzenia dziecka.
            </p>
          </section>

          <section>
            <h3>3. Granice w relacjach z dzieckiem</h3>

            <p>
              Niedopuszczalne są przemoc, groźby, krzyk w celu wymuszenia
              posłuszeństwa, zawstydzanie, wyśmiewanie lęku, obraźliwe
              komentarze o wyglądzie lub stanie uzębienia, wypowiedzi
              seksualizujące oraz dotyk bez uzasadnienia związanego
              z opieką lub bezpieczeństwem. Nie wolno przytrzymywać dziecka
              w celu ukarania go ani dla wygody personelu.
            </p>

            <p>
              Kontakt z dzieckiem poza wizytą odbywa się w celach związanych
              z opieką, przez służbowe kanały placówki. Zabronione jest
              nawiązywanie prywatnych relacji przez media społecznościowe,
              wysyłanie osobistych wiadomości, proponowanie spotkań
              niezwiązanych z opieką lub żądanie zachowania takiego kontaktu
              w tajemnicy.
            </p>

            <p>
              Nie wolno fotografować ani nagrywać dzieci prywatnym telefonem.
              Potrzebę wykonania zdjęcia do dokumentacji leczenia personel
              wyjaśnia przed jego wykonaniem. Wykorzystanie wizerunku
              w innym celu wymaga odrębnej podstawy i poszanowania zdania
              dziecka. Zgoda na leczenie nie obejmuje publikacji zdjęć.
            </p>
          </section>

          <section>
            <h3>4. Relacje między dziećmi i bezpieczeństwo w internecie</h3>

            <p>
              W poczekalni i gabinecie dzieci mają prawo do prywatności
              i spokojnego pobytu. Niedopuszczalne są bicie, zastraszanie,
              poniżanie, dotykanie drugiej osoby wbrew jej woli, nagrywanie
              jej bez zgody i rozpowszechnianie takich nagrań. Pracownik,
              który zauważy krzywdzenie przez inne dziecko, przerywa
              zachowanie, zapewnia dzieciom bezpieczną przestrzeń i zgłasza
              zdarzenie kierownikowi. Rozmowy z dziećmi prowadzi oddzielnie,
              bez publicznego ustalania winy.
            </p>

            <p>
              Urządzenia służbowe służą do pracy personelu. Jeżeli podczas
              wizyty pracownik pokazuje dziecku materiał edukacyjny,
              wcześniej sprawdza jego treść i towarzyszy dziecku podczas
              oglądania. Gdy dziecko widzi lub otrzymuje treści
              pornograficzne, przemocowe albo nakłaniające do niebezpiecznego
              kontaktu, pracownik przerywa ekspozycję, zapewnia wsparcie
              i przekazuje sprawę kierownikowi. Materiałów przedstawiających
              seksualne wykorzystanie dziecka nie kopiuje ani nie rozsyła.
            </p>
          </section>

          <section>
            <h3>5. Przyjęcie zgłoszenia i pierwsza reakcja</h3>

            <ol className="list-decimal space-y-3 pl-5">
              <li>
                <strong>Zadbaj o bezpieczeństwo.</strong> Pracownik,
                który widzi zagrożenie, podejmuje możliwe i bezpieczne
                działania ochronne. W razie bezpośredniego zagrożenia życia
                lub zdrowia wzywa pomoc pod numerem 112 i udziela pomocy
                w zakresie swoich kompetencji. Nie czeka na zgodę
                przełożonego.
              </li>
              <li>
                <strong>Wysłuchaj dziecka.</strong> Pracownik zapewnia
                spokojne miejsce, daje dziecku mówić własnymi słowami
                i pyta tylko o to, co potrzebne do zapewnienia bezpieczeństwa.
                Nie podpowiada odpowiedzi, nie prowadzi przesłuchania
                i nie prosi o wielokrotne powtarzanie relacji.
              </li>
              <li>
                <strong>Wyjaśnij kolejny krok.</strong> Pracownik dziękuje
                za zgłoszenie i mówi dziecku, komu przekaże informację
                i dlaczego. Nie obiecuje zachowania tajemnicy, której
                dochowanie mogłoby narazić dziecko na dalszą krzywdę.
              </li>
              <li>
                <strong>Przekaż sprawę.</strong> Każdy pracownik przyjmuje
                zgłoszenie i niezwłocznie przekazuje je kierownikowi
                placówki. Pod jego nieobecność sprawę prowadzi zastępujący
                go wspólnik. Jeżeli podejrzenie dotyczy kierownika,
                pracownik zwraca się do innego wspólnika niezwiązanego
                ze sprawą. Jeżeli brak takiej osoby albo zwłoka zagraża
                dziecku, pracownik sam zawiadamia właściwe służby.
              </li>
            </ol>
          </section>

          <section>
            <h3>6. Interwencja i zawiadomienie właściwych instytucji</h3>

            <p>
              Osoba prowadząca interwencję ocenia pilność sprawy, ustala
              sposób zapewnienia dziecku bezpieczeństwa i dokumentuje podjęte
              działania. Do rozpoczęcia interwencji wystarczy uzasadnione
              podejrzenie. Personel nie rozstrzyga samodzielnie, czy doszło
              do popełnienia przestępstwa.
            </p>

            <ul className="mt-3 list-disc space-y-3 pl-5">
              <li>
                <strong>Podejrzenie przestępstwa na szkodę dziecka.</strong>{' '}
                Kierownik lub zastępujący go wspólnik niezwłocznie przekazuje
                zawiadomienie Policji lub prokuraturze. Wewnętrzne
                zgłoszenie nie zastępuje osobistego obowiązku zawiadomienia,
                gdy taki obowiązek wynika z przepisów.
              </li>
              <li>
                <strong>Zagrożenie dobra dziecka.</strong> Gdy okoliczności
                wskazują na potrzebę ingerencji sądu opiekuńczego,
                w szczególności przy poważnym zaniedbaniu lub braku
                bezpiecznej opieki, kierownik zawiadamia właściwy sąd
                rodzinny, podając zaobserwowane fakty.
              </li>
              <li>
                <strong>Podejrzenie przemocy domowej.</strong> Uprawniony
                przedstawiciel ochrony zdrowia, który w toku czynności
                zawodowych powziął uzasadnione podejrzenie przemocy
                domowej, wszczyna procedurę „Niebieskie Karty” przez
                wypełnienie formularza „Niebieska Karta – A” i przekazuje
                go właściwemu zespołowi interdyscyplinarnemu zgodnie
                z przepisami. Zgoda osoby doznającej przemocy ani jej
                opiekuna nie jest warunkiem wszczęcia procedury.
              </li>
              <li>
                <strong>Podejrzenie dotyczące członka personelu.</strong>{' '}
                Kierownik zapewnia dziecku opiekę innej osoby i odsuwa
                osobę, której dotyczy podejrzenie, od kontaktu z dziećmi
                na czas wyjaśniania sprawy. Nie organizuje konfrontacji
                dziecka z tą osobą. Równolegle podejmuje wymagane działania
                zewnętrzne.
              </li>
            </ul>

            <p className="mt-3">
              Informacje przekazuje się bezpiecznemu rodzicowi lub opiekunowi,
              o ile nie naraża to dziecka na dalszą krzywdę. Jeśli podejrzenie
              dotyczy opiekuna, placówka nie uzależnia pomocy od jego zgody
              i uzgadnia dalsze działania ochronne z właściwymi służbami.
            </p>
          </section>

          <section>
            <h3>7. Wsparcie dziecka po ujawnieniu krzywdzenia</h3>

            <p>
              Kierownik, wspólnie z osobą udzielającą świadczenia, ustala
              plan wsparcia odpowiedni do potrzeb dziecka. Włącza w ustalenia
              dziecko w sposób dostosowany do jego wieku, a także bezpiecznego
              opiekuna, jeżeli jest to możliwe i leży w interesie dziecka.
            </p>

            <p>
              Plan wskazuje, czego dziecko potrzebuje teraz, kto odpowiada
              za poszczególne działania, jak bezpiecznie kontaktować się
              z rodziną i kiedy sprawdzić, czy pomoc została udzielona.
              Może obejmować pomoc medyczną, zmianę osoby prowadzącej
              kolejną wizytę oraz ułatwienie kontaktu z ośrodkiem pomocy
              społecznej, ośrodkiem interwencji kryzysowej lub specjalistą.
              Osoba prowadząca sprawę zapisuje wynik sprawdzenia i w razie
              potrzeby aktualizuje plan.
            </p>
          </section>

          <section>
            <h3>8. Dokumentowanie interwencji i poufność</h3>

            <p>
              Pracownik przyjmujący zgłoszenie sporządza notatkę.
              Zapisuje datę, okoliczności, zaobserwowane fakty, istotne
              słowa dziecka w ich możliwie dokładnym brzmieniu, podjęte
              działania i osobę, której przekazał sprawę. Wyraźnie rozróżnia
              własne obserwacje od informacji otrzymanych od innych osób.
            </p>

            <p>
              Kierownik prowadzi rejestr interwencji. Do zapisu sprawy
              dołącza decyzje, daty zawiadomień, potwierdzenia przekazania
              oraz plan wsparcia. Dokumenty papierowe przechowuje się
              w zamknięciu, a elektroniczne w miejscu z ograniczonym
              dostępem. Dostęp mają tylko osoby upoważnione w zakresie
              potrzebnym do wykonania ich zadań.
            </p>

            <p>
              Informacje istotne dla zdrowia i udzielonych świadczeń
              personel medyczny odnotowuje również w dokumentacji medycznej.
              Dokumenty przechowuje się przez okres właściwy dla ich rodzaju,
              z uwzględnieniem obowiązków prawnych i trwających postępowań.
            </p>
          </section>

          <section>
            <h3>9. Przygotowanie personelu i przegląd standardów</h3>

            <p>
              Kierownik odpowiada za przygotowanie personelu do stosowania
              standardów. Przed rozpoczęciem pracy omawia z każdą osobą
              granice kontaktu z dzieckiem, drogę zgłoszenia, postępowanie
              w nagłym zagrożeniu oraz sposób sporządzenia notatki.
              Przygotowanie może prowadzić wyznaczona przez niego osoba
              znająca zasady ochrony dzieci, prawa pacjenta i procedury
              interwencji obowiązujące w placówce.
            </p>

            <p>
              Odbycie instruktażu dokumentuje się datą, zakresem szkolenia,
              nazwiskiem osoby prowadzącej i potwierdzeniem uczestnika.
              Po zmianie procedur kierownik przekazuje personelowi nowe
              zasady i dokumentuje zapoznanie się z nimi.
            </p>

            <p>
              Co najmniej raz na dwa lata kierownik ocenia standardy,
              uwzględniając zmiany prawa, zgłoszone zdarzenia oraz uwagi
              dzieci, opiekunów i personelu. Wnioski zapisuje na piśmie.
              Jeżeli zdarzenie ujawni lukę w ochronie dziecka, przegląd
              przeprowadza się wcześniej.
            </p>
          </section>

          <section>
            <h3>10. Dostęp do standardów</h3>

            <p>
              Pełna wersja standardów i skrócona wersja dla dzieci są
              przeznaczone do udostępnienia na stronie dentalcentrum.net
              oraz do wywieszenia w widocznym miejscu w placówce.
              Dziecko lub opiekun może poprosić pracownika o przeczytanie
              zasad, wyjaśnienie ich prostszym językiem lub pomoc
              w przekazaniu uwag kierownikowi.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}