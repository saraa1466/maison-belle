# Maison Belle

## 1. Opis aplikacije

Maison Belle je spletna aplikacija za kozmetični salon, ki uporabnikom omogoča pregled lepotnih storitev, rezervacijo terminov in pregled svojih rezervacij.

Aplikacija je izdelana v ogrodju Angular. Namen projekta je izdelava preglednega, estetskega in uporabniku prijaznega čelnega dela spletne aplikacije.

## 2. Problem, ki ga aplikacija rešuje

Naročanje na kozmetične storitve pogosto poteka preko telefonskih klicev ali sporočil, kar lahko povzroči težave pri organizaciji terminov.

Maison Belle je namenjena enostavnejšemu naročanju na storitve in boljši organizaciji rezervacij.

## 3. Ciljna skupina

Aplikacija je namenjena:

- strankam kozmetičnega salona,
- osebam, ki želijo rezervirati lepotno storitev,
- zaposlenim in administratorjem kozmetičnega salona.

## 4. Funkcionalnosti aplikacije

- Pregled lepotnih storitev.
- Prikaz cen in trajanja storitev.
- Rezervacija terminov.
- Registracija uporabnikov.
- Prijava in odjava uporabnikov.
- Pregled prihajajočih in preteklih rezervacij.
- Administratorski pregled rezervacij.
- Upravljanje storitev salona.
- Prikaz mnenj strank.
- Prikaz kontaktnih podatkov in delovnega časa.

Trenutno so funkcionalnosti prikazane na čelnem delu aplikacije s statičnimi podatki in osnovnim demonstracijskim delovanjem obrazcev.

## 5. Uporabniške vloge

### Neprijavljen obiskovalec

- Pregled začetne strani.
- Pregled storitev in cen.
- Pregled informacij o salonu.
- Dostop do prijave in registracije.
- Dostop do rezervacijskega obrazca.

### Stranka

- Prijava in odjava.
- Rezervacija termina.
- Pregled lastnih rezervacij.
- Pregled preteklih obiskov.

### Administrator

- Pregled rezervacij strank.
- Pregled statistike salona.
- Dodajanje, urejanje in brisanje storitev.
- Upravljanje rezervacij.

Navedene pravice predstavljajo načrt končne aplikacije. Dejanska avtorizacija še ni implementirana.

## 6. Načrt podatkovne baze

Za nadaljnji razvoj aplikacije so predvidene naslednje tabele.

### Uporabniki

| Atribut       | Opis                      |
| ------------- | ------------------------- |
| id_uporabnika | Primarni ključ            |
| ime           | Ime uporabnika            |
| priimek       | Priimek uporabnika        |
| email         | Elektronski naslov        |
| telefon       | Telefonska številka       |
| geslo         | Zgoščeno geslo uporabnika |
| vloga         | Stranka ali administrator |

### Storitve

| Atribut     | Opis                        |
| ----------- | --------------------------- |
| id_storitve | Primarni ključ              |
| naziv       | Naziv storitve              |
| opis        | Opis storitve               |
| cena        | Cena storitve               |
| trajanje    | Trajanje storitve v minutah |
| slika       | Pot do slike storitve       |

### Rezervacije

| Atribut        | Opis               |
| -------------- | ------------------ |
| id_rezervacije | Primarni ključ     |
| id_uporabnika  | Tuji ključ         |
| id_storitve    | Tuji ključ         |
| datum          | Datum rezervacije  |
| ura            | Ura rezervacije    |
| status         | Stanje rezervacije |

### Mnenja

| Atribut       | Opis           |
| ------------- | -------------- |
| id_mnenja     | Primarni ključ |
| id_uporabnika | Tuji ključ     |
| id_storitve   | Tuji ključ     |
| ocena         | Ocena storitve |
| komentar      | Mnenje stranke |

### Povezave med tabelami

- En uporabnik ima lahko več rezervacij.
- Ena storitev ima lahko več rezervacij.
- En uporabnik lahko odda več mnenj.
- Ena storitev ima lahko več mnenj.

Podatkovna baza v trenutni različici še ni izdelana.

## 7. Angular komponente

| Komponenta      | Opis                                 |
| --------------- | ------------------------------------ |
| Header          | Glava aplikacije in navigacija       |
| Footer          | Noga aplikacije in kontaktni podatki |
| Home            | Začetna stran aplikacije             |
| About           | Predstavitev kozmetičnega salona     |
| ServiceCard     | Kartica posamezne storitve           |
| ReviewCard      | Kartica mnenja stranke               |
| Booking         | Obrazec za rezervacijo termina       |
| Login           | Obrazec za prijavo                   |
| Register        | Obrazec za registracijo              |
| MyAppointments  | Pregled rezervacij uporabnika        |
| AppointmentCard | Kartica posamezne rezervacije        |
| Admin           | Administratorska nadzorna plošča     |

### Večkratno uporabljene komponente

- ServiceCard – prikaz različnih lepotnih storitev.
- ReviewCard – prikaz različnih mnenj strank.
- AppointmentCard – prikaz posameznih rezervacij.

Za prenos podatkov med komponentami se uporablja @Input().

### Hierarhija komponent

    App
    ├── Header
    ├── RouterOutlet
    │   ├── Home
    │   │   ├── ServiceCard
    │   │   ├── About
    │   │   └── ReviewCard
    │   ├── Booking
    │   ├── Login
    │   ├── Register
    │   ├── MyAppointments
    │   │   └── AppointmentCard
    │   └── Admin
    └── Footer

## 8. Uporabljene tehnologije

- Angular 22
- Angular CLI 22.2.7
- TypeScript
- HTML
- SCSS
- Angular Material
- Font Awesome
- Node.js
- npm
- Visual Studio Code

### Angular Material

V aplikaciji so uporabljene naslednje vrste komponent:

- MatFormField – oblikovanje vnosnih polj.
- MatInput – vnos podatkov.
- MatSelect – izbira storitve in termina.
- MatButton – oblikovanje gumbov.

### Font Awesome

Ikone so uvožene v TypeScript datotekah in prikazane s komponento fa-icon.

Primeri uporabljenih ikon:

- faUser – uporabniški račun.
- faCalendarDays – rezervacije.
- faRightFromBracket – odjava.
- faGear – administracija.
- faLocationDot – lokacija salona.
- faPhone – telefonska številka.
- faEnvelope – elektronski naslov.

### Oblikovanje

Aplikacija uporablja enoten vizualni slog z nežnimi bež, rjavimi in rožnatimi odtenki.

S pomočjo CSS media queries je uporabniški vmesnik prilagojen tudi manjšim zaslonom.

## 9. Namestitev in zagon projekta

Za zagon projekta potrebujemo Node.js in npm.

Najprej namestimo potrebne pakete:

    npm install

Nato zaženemo Angular aplikacijo:

    npx ng serve -o

Aplikacija se odpre v spletnem brskalniku.

Privzeti naslov aplikacije je:

    http://localhost:4200/

### Prevajanje projekta

Za preverjanje in prevajanje projekta uporabimo ukaz:

    npx ng build

Prevedene datoteke se shranijo v mapo:

    dist/maison-belle

Projekt je bil uspešno preveden brez napak in opozoril.

## 10. Tedenski dnevnik napredka

### 1. teden – Načrtovanje

- Načrt: izbira ideje in funkcionalnosti aplikacije.
- Izdelano: zasnova aplikacije za kozmetični salon.
- Težave: izbira primernega imena in obsega aplikacije.
- Naslednji korak: izdelava Angular projekta.

### 2. teden – Osnovna struktura

- Načrt: izdelava osnovnih komponent.
- Izdelano: struktura projekta, navigacija, glava in noga.
- Težave: organizacija komponent in povezovanje strani.
- Naslednji korak: izdelava vsebinskih strani.

### 3. teden – Uporabniški vmesnik

- Načrt: izdelava glavnih strani in obrazcev.
- Izdelano: začetna stran, rezervacija, prijava in registracija.
- Težave: oblikovanje in razporeditev elementov.
- Naslednji korak: izdelava dodatnih uporabniških pogledov.

### 4. teden – Dodelava komponent

- Načrt: izdelava večkratno uporabnih komponent.
- Izdelano: kartice storitev, mnenj in rezervacij ter administratorska stran.
- Težave: povezovanje komponent in posodabljanje navigacije.
- Naslednji korak: dodelava uporabniškega vmesnika.

### 5. teden – Zunanje knjižnice

- Načrt: uporaba Angular Material in Font Awesome.
- Izdelano: vključitev Material komponent in ikon.
- Težave: prilagajanje videza komponent izbrani barvni shemi.
- Naslednji korak: končno testiranje.

### 6. teden – Zaključek

- Načrt: preverjanje aplikacije in priprava dokumentacije.
- Izdelano: preverjanje mobilnega prikaza, ureditev slik, imena aplikacije in uspešno prevajanje projekta.
- Težave: opozorilo glede velikosti aplikacije in staro ime projekta v konfiguraciji.
- Naslednji korak: dokončanje dokumentacije in oddaja projekta.

## 11. Nadaljnji razvoj

V naslednji fazi razvoja je predvidena izdelava zalednega dela aplikacije.

Načrtovane izboljšave:

- Izdelava Node.js strežnika.
- Vzpostavitev podatkovne baze.
- Izdelava REST API-ja.
- Dejanska registracija in prijava uporabnikov.
- Varno shranjevanje gesel.
- Preverjanje uporabniških pravic.
- Shranjevanje rezervacij v podatkovno bazo.
- Preverjanje razpoložljivosti terminov.
- Preprečevanje podvojenih rezervacij.
- Odpoved in spreminjanje rezervacij.
- Upravljanje storitev preko administratorskega vmesnika.

Trenutna različica aplikacije predstavlja osnovo za nadaljnji razvoj celotnega sistema Maison Belle.
