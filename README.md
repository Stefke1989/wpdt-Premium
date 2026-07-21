# wpdt-Premium — Playwright Automation

Playwright projekat za automatizaciju testiranja **wpDataTables Premium** plugina.

---

## Preduslovi

- [Node.js](https://nodejs.org/) (LTS verzija)

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

- [VSCode](https://code.visualstudio.com/) (preporučeno)

- WordPress lokalno okruženje konfigurirano u `.env` putem `BASE_URL` (podrazumevano `http://localhost:8080`)
- Instaliran Classic Editor plugin u WordPress-u

---

## Setup

### 1. Kloniraj projekat

```
git clone https://github.com/Stefke1989/wpdt-Premium.git
cd wpdt-Premium
```

### 2. Instaliraj zavisnosti

```
npm install
npx playwright install
```

### 3. Konfiguracija okruženja

Kopiraj `.env.example` i napravi `.env` fajl:

```
cp .env.example .env
```

Otvori `.env` i popuni sa svojim podacima:

```
BASE_URL=http://localhost:8080
WP_ADMIN_USER=tvoj_username
WP_ADMIN_PASS=tvoja_lozinka
GS_SERVICE_ACCOUNT_PATH=tests/fixtures/gs-service-account.json
```

> Napomena: testovi sada koriste `BASE_URL` iz `.env`, pa se adresa može promeniti bez izmene koda.

### 4. Google Sheets service account

Fajl `tests/fixtures/gs-service-account.json` nije u verzionom kontrolisanju iz bezbednosnih razloga.
Ključ moraš dodati ručno, zato što sadrži osetljive podatke koji ne bi trebalo da se dele u GitHub repozitorijumu.
Dobićeš ga zasebno (Slack) — stavi ga u `tests/fixtures/` folder i ažuriraj `GS_SERVICE_ACCOUNT_PATH` ako je potrebno.

### 5. Pokreni WordPress lokalno

Provjeri da ti je Docker Desktop pokrenut i da WordPress radi na `http://localhost:8080`.
Ako ne radi, pokreni svoj Docker compose setup.

---

## Pokretanje testova

### Svi testovi odjednom

```
npx playwright test
```

### Jedan test

```
npx playwright test "CSV Table"
```

### UI mod (vizuelno praćenje — preporučeno za početak)

```
npx playwright test --ui
```

### Headed mod (vidi browser tokom izvršavanja)

```
npx playwright test --headed
```

---

## Struktura projekta

```
wpdt-Premium/
├── tests/
│   ├── helpers/          # Helper funkcije po tipu tabele
│   ├── fixtures/         # Test fajlovi (Excel, CSV...) i GS ključ
│   └── full_test.spec.js # Glavni test fajl
├── .env.example          # Šablon za environment varijable
├── playwright.config.js
└── package.json
```

---

## Lista testova

Test
Opis

Simple Table
Kreira jednostavnu tabelu

CSV Table
Kreira tabelu iz CSV fajla

EXCEL Table
Kreira tabelu iz Excel fajla

Google Sheet API
Kreira tabelu preko Google Sheets API

Google Sheet Web
Kreira tabelu preko Publish to Web linka

Imported Manual Table
Importuje tabelu iz fajla

JSON Table
Kreira tabelu iz JSON izvora

Nested JSON Table
Kreira tabelu iz nested JSON izvora

Manual Table
Ručno kreira tabelu sa unosima

Query MySQL Table
Kreira tabelu MySQL query-jem

Query WpDb Table
Kreira tabelu WordPress DB query-jem

SQL Query Table
Kreira tabelu direktnim SQL query-jem

WP Post Table
Kreira tabelu iz WP postova

Woo Table
Kreira WooCommerce tabelu

XML Table
Kreira tabelu iz XML izvora
