# Job Letter Builder

> Datenschutzfreundlicher Bewerbungs-Builder für Anschreiben, Lebensläufe und komplette Bewerbungsmappen – lokal im Browser, ohne Benutzerkonto und ohne zentrale Profildatenbank.

[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](./Dockerfile)

## Links

- **Repository:** [github.com/mleem97/mm-jlb](https://github.com/mleem97/mm-jlb)
- **Issues:** [github.com/mleem97/mm-jlb/issues](https://github.com/mleem97/mm-jlb/issues)
- **Pull Requests:** [github.com/mleem97/mm-jlb/pulls](https://github.com/mleem97/mm-jlb/pulls)
- **Contributing:** [`CONTRIBUTING.md`](./CONTRIBUTING.md)

## Überblick

**Job Letter Builder** führt durch einen strukturierten Bewerbungsprozess und erzeugt Anschreiben, Lebensläufe, Anlagenverzeichnisse und vollständige Bewerbungsmappen. Profildaten und hochgeladene Dokumente werden im Browser über `localStorage` und IndexedDB gespeichert.

Die Anwendung benötigt keine Registrierung, keine serverseitige Datenbank und keine serverseitige Dateispeicherung. Der Server liefert die Next.js-Anwendung aus und übernimmt nur die optionalen Netzwerkfunktionen für KI-Generierung und SMTP-Versand.

## Funktionen

- 10-Schritte-Assistent für persönliche Daten, Berufserfahrung, Bildung, Skills, Projekte, Anschreiben, Layout, Anlagen und Export
- Lebenslauf- und Anschreiben-Editor mit Live-Vorschau
- mehrere Layout-Vorlagen, Farbpaletten und Schriftarten
- Foto-Upload mit Komprimierung und Zuschneiden
- ATS-Score, Job-Match, Tonalitätsprüfung und Erkennung von Karrierelücken
- PDF-, ZIP-, JSON- und iCal-Export
- LinkedIn-, XING- und CSV-Import
- Bewerbungstracker und Nachfass-Erinnerungen
- PWA-Installation und Offline-Unterstützung über Serwist
- Benutzeroberfläche auf Deutsch, Englisch und Französisch
- optionale KI-Unterstützung mit OpenAI, Anthropic, Google Gemini, Ollama, Perplexity und Kimi
- optionaler E-Mail-Versand über einen eigenen SMTP-Zugang

## Datenschutz und Vertrauensmodell

- Bewerbungsdaten, Anhänge, KI-Konfiguration und SMTP-Konfiguration werden im Browser der jeweiligen Domain gespeichert.
- Die Anwendung verwendet keine zentrale Benutzer- oder Profildatenbank.
- Für die Kernfunktionen sind keine externen Dienste erforderlich.
- Bei einer KI-Anfrage werden Prompt, Modell und der im Browser gespeicherte API-Key an den selbst gehosteten Next.js-Server gesendet. Der Server leitet die Anfrage an den gewählten Anbieter weiter.
- Beim E-Mail-Versand werden SMTP-Zugangsdaten und Anhänge für den Versand an den selbst gehosteten Server übertragen.
- Die Anwendung speichert diese Zugangsdaten nicht in einer serverseitigen Datenbank. Reverse Proxies, Plattform-Logs oder eigene Infrastruktur können jedoch Metadaten protokollieren.

Die optionalen Serverfunktionen benötigen einen vom Betreiber festgelegten Zugangsschlüssel. Beide SMTP-Server-Actions und der KI-Endpunkt prüfen die Freigabe auf dem Server, bevor eine Verbindung aufgebaut wird. Diese gemeinsame Instanzfreigabe ist keine Benutzerverwaltung oder Mandantentrennung. Berechtigte Nutzer dürfen auch interne SMTP- und Ollama-Ziele verwenden; der Schlüssel gehört deshalb ausschließlich in vertrauenswürdige Hände.

### Serverfunktionen freischalten

1. `.env.example` nach `.env.local` kopieren; bei Docker Compose stattdessen `.env` verwenden.
2. Einen zufälligen Schlüssel lokal erzeugen:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
   ```

3. Den Wert als **`JLB_SERVER_ACCESS_KEY`** hinterlegen. Mindestens 32 Zeichen sind erforderlich; ein zufälliger Schlüssel ist einer selbst gewählten Zeichenfolge vorzuziehen.
4. Für Deployments **`JLB_PUBLIC_ORIGIN`** auf die exakt verwendete Adresse ohne Pfad setzen, etwa `https://bewerbung.example.org`. Bei lokalem Loopback-Betrieb kann die Origin automatisch ermittelt werden.
5. Den Server neu starten und den Schlüssel in den KI- oder E-Mail-Einstellungen unter **Serverzugang** eingeben.

Die Freigabe gilt acht Stunden und wird als signiertes, origin-gebundenes HttpOnly-/SameSite-Strict-Cookie gespeichert. Unter HTTPS sind zusätzlich `Secure` und der `__Host-`-Präfix aktiv. Der Zugangsschlüssel selbst wird nicht in localStorage gespeichert. Eine Schlüsselrotation macht bestehende Sitzungen ungültig. Das Entsperren ist auf 20 Versuche je Minute und Serverprozess begrenzt; dies ersetzt keine instanzübergreifende Begrenzung am Reverse Proxy.

Ohne konfigurierten Schlüssel bleiben Bearbeitung, Tracker und lokale Exporte verfügbar. KI und SMTP zeigen dann einen verständlichen Hinweis zur fehlenden Betreiberfreigabe. **Bestehende Deployments müssen diese beiden Variablen setzen, um die Serverfunktionen nach dem Update weiterzuverwenden.**

## Lokale Entwicklung

### Voraussetzungen

- Node.js 26 LTS; die Referenzversion steht in [`.node-version`](./.node-version). Node.js 24 LTS ab 24.15 wird ebenfalls unterstützt.
- pnpm 12.29.0, festgelegt durch `packageManager` in [`package.json`](./package.json)

Docker und die lokale Referenzumgebung verwenden dieselbe Node-Version. Die tatsächlich aufgelösten Paketversionen stehen in `pnpm-lock.yaml`.

### Installation

```bash
git clone https://github.com/mleem97/mm-jlb.git
cd mm-jlb
npm install --global pnpm@12.29.0
pnpm install --frozen-lockfile
pnpm dev
```

Anschließend ist die Anwendung unter [http://localhost:3000](http://localhost:3000) erreichbar.

### Scripts

| Script | Beschreibung |
|---|---|
| `pnpm dev` | Entwicklungsserver starten |
| `pnpm build` | Produktions-Build mit Turbopack und Service Worker erstellen |
| `pnpm start` | Standalone-Server des Produktions-Builds starten |
| `pnpm lint` | TypeScript-bewusstes ESLint einschließlich Promise- und Callback-Prüfung |
| `pnpm doctor` | Vollständige lokale React-Quellcodeprüfung ohne Score-/Socket-Netzwerkaufrufe |
| `pnpm audit` | Abhängigkeiten über die Advisory-Datenbank prüfen |
| `pnpm type-check` | TypeScript prüfen |
| `pnpm test:unit` | Unit-Tests einmalig ausführen |
| `pnpm test:unit:watch` | Unit-Tests im Watch-Modus ausführen |
| `pnpm test:unit:ui` | Vitest UI starten |
| `pnpm test:e2e` | Playwright E2E-Tests ausführen; lokal mit Entwicklungsserver, in CI gegen den vorherigen Produktions-Build |
| `pnpm test:e2e:ui` | Playwright UI starten |
| `pnpm test:e2e:headed` | E2E-Tests mit sichtbarem Browser ausführen |

## Self-Hosting mit Docker

Das Repository enthält ein Multi-Stage-`Dockerfile`, eine `.dockerignore`, einen Health-Endpunkt und eine `docker-compose.yml`. Das Produktions-Image basiert auf Node.js 26 LTS, verwendet die Next.js-Standalone-Ausgabe, läuft als nicht privilegierter Benutzer und lauscht auf Port `3000`.

Beim Build werden die in `package.json` festgelegte pnpm-Version, das Lockfile und die Build-Freigaben aus `pnpm-workspace.yaml` verwendet. Das Basisimage ist über Version und Digest festgelegt. Der Paketmanager und die vollständigen Entwicklungsabhängigkeiten bleiben in den Build-Stufen.

### Docker Compose

```bash
git clone https://github.com/mleem97/mm-jlb.git
cd mm-jlb
docker compose up -d --build
```

Standardmäßig ist die Anwendung unter `http://localhost:3000` erreichbar. Ein anderer Host-Port kann über `APP_PORT` gesetzt werden:

```bash
APP_PORT=8080 docker compose up -d --build
```

Status prüfen:

```bash
docker compose ps
curl http://localhost:3000/api/health
```

Aktualisieren:

```bash
git pull
docker compose up -d --build --remove-orphans
```

### Docker ohne Compose

```bash
docker build -t mm-jlb .
docker run -d \
  --name mm-jlb \
  --restart unless-stopped \
  -p 3000:3000 \
  mm-jlb
```

## Deployment auf Coolify

1. In Coolify ein neues **Application**-Resource anlegen und dieses Repository verbinden.
2. Als Build Pack **Dockerfile** auswählen.
3. Als Dockerfile-Pfad `Dockerfile` verwenden.
4. Den Container-Port auf `3000` setzen.
5. Als Healthcheck-Pfad `/api/health` konfigurieren.
6. Domain und HTTPS konfigurieren und das Deployment starten.

Für den lokalen Editor werden keine serverseitigen Secrets oder Datenbankvariablen benötigt. `JLB_PUBLIC_ORIGIN` in Coolify als Build- und Laufzeitvariable auf die öffentliche Origin setzen: Die beim Build erzeugten Social-Preview-URLs und die Serverfreigabe verwenden dieselbe Adresse. Für KI und SMTP zusätzlich `JLB_SERVER_ACCESS_KEY` ausschließlich als Laufzeitvariable setzen. Provider-Keys und SMTP-Zugänge werden weiterhin in der Oberfläche hinterlegt.

## Deployment auf Dokploy

1. In Dokploy ein neues **Docker Compose**-Projekt anlegen und das Repository verbinden.
2. Als Compose-Datei `docker-compose.yml` auswählen.
3. Den Service `app` verwenden und die Domain auf Container-Port `3000` routen.
4. Deployment starten und `/api/health` als Healthcheck verwenden.

Es wird kein Volume benötigt, weil die Anwendung keine serverseitigen Bewerbungsdaten persistiert. `JLB_PUBLIC_ORIGIN` in der Compose-Umgebung setzen; Compose übergibt die öffentliche Adresse an Build und Laufzeit. Für KI und SMTP zusätzlich `JLB_SERVER_ACCESS_KEY` setzen; dieser Schlüssel wird ausschließlich zur Laufzeit übergeben. `APP_PORT` passt bei Bedarf die direkte Host-Port-Bindung an.

## Datenhaltung und Backups

Die Daten gehören zum Browser-Origin. Das bedeutet:

- Ein Container-Neustart oder Deployment löscht die Bewerbungsdaten nicht.
- Ein Wechsel von Domain, Subdomain, Protokoll oder Port erzeugt aus Browsersicht einen neuen Speicherbereich.
- Vor einem Wechsel der Browser-Origin ein **ZIP-Backup** exportieren und auf der neuen Instanz importieren, wenn Anhänge wie Zeugnisse übernommen werden sollen. Ein JSON-Export enthält nur die Angaben und Verweise zu Anhängen, nicht die Dateien. Die alte Instanz erst abschalten, wenn sich die importierten Anhänge auf der neuen öffnen lassen.
- Server-Volumes und Datenbank-Backups ersetzen keinen Browser-Export.

## Ollama im Docker-Betrieb

Die Ollama-URL wird in der Oberfläche konfiguriert und vom Next.js-Server aufgerufen. `http://localhost:11434/v1` verweist innerhalb eines Containers auf den Anwendungscontainer, nicht auf den Docker-Host.

Je nach Umgebung kann beispielsweise verwendet werden:

- Docker Desktop: `http://host.docker.internal:11434/v1`
- gemeinsames Compose-Netzwerk: `http://ollama:11434/v1`
- externer Ollama-Server: eine intern erreichbare HTTPS- oder HTTP-URL

Die Zieladresse sollte nur für vertrauenswürdige Benutzer konfigurierbar sein, da der Server ausgehende Requests an diese Adresse ausführt.

## Produktionshinweise

- TLS/HTTPS am Reverse Proxy aktivieren.
- Öffentliche Instanzen mit SSO, Basic Auth, VPN oder einem Access-Proxy schützen.
- Ausgehende Netzwerkverbindungen des Containers auf benötigte KI- und SMTP-Ziele begrenzen, sofern die Infrastruktur dies unterstützt.
- Der E-Mail-Versand unterstützt höchstens zehn Anhänge mit zusammen 10 MiB Nutzdaten. Das Server-Action-Limit beträgt 16 MiB einschließlich Base64-Kodierung und weiterer Formulardaten; ungültige oder größere Anhänge werden vor dem SMTP-Aufruf abgewiesen.
- Proxy- und Plattform-Logs auf sensible Request-Daten prüfen.
- Regelmäßig JSON-Exporte als benutzerseitige Backups erstellen.
- Nach Updates den Healthcheck und mindestens `pnpm type-check`, `pnpm lint` und `pnpm test:unit` ausführen.

## Healthcheck

```http
GET /api/health
```

Beispielantwort:

```json
{
  "status": "ok",
  "service": "job-letter-builder",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

## Tech Stack

| Bereich | Technologie |
|---|---|
| Framework | Next.js 16, App Router, Turbopack |
| UI | React 19, shadcn/ui, Radix UI |
| Laufzeit | Node.js 26 LTS, zusätzlich Node.js 24 LTS ab 24.15 |
| Sprache | TypeScript 6.0 |
| Styling | Tailwind CSS 4 |
| State | Zustand 5 mit Browser-Persistenz |
| Formulare | React Hook Form und Zod |
| Browser-Datenbank | Dexie / IndexedDB |
| PDF | `@react-pdf/renderer` und `pdf-lib` |
| KI | Vercel AI SDK 7 mit mehreren Providern |
| E-Mail | Nodemailer über Server Actions |
| PWA | Serwist mit Turbopack-Integration |
| Internationalisierung | next-intl, Deutsch/Englisch/Französisch |
| Tests | Vitest, Testing Library und Playwright |
| Qualität | ESLint 9, TypeScript und GitHub Actions |
| Deployment | Docker, Docker Compose, Next.js Standalone |

TypeScript 6.0 und ESLint 9 werden zusammen mit den kompatiblen Next.js- und ESLint-Plugins verwendet. Höhere Hauptversionen werden erst übernommen, wenn deren Peer-Abhängigkeiten zusammenpassen und die Prüfungen bestanden sind.

## Repository-Struktur

```text
.
├── app/                         # Next.js App Router
│   ├── (builder)/               # Bewerbungs-Assistent und Dashboard
│   ├── actions/                 # Server Actions, unter anderem SMTP
│   ├── api/                     # KI- und Health-Endpunkte
│   └── sw.ts                    # Service Worker
├── components/                  # UI-, Feature- und Layout-Komponenten
├── e2e/                         # Playwright E2E-Tests
├── hooks/                       # React Hooks
├── i18n/                        # Locale-Konfiguration und Provider
├── lib/                         # AI, Exporte, Imports, Schemas und Utilities
├── messages/                    # Übersetzungen für de, en und fr
├── public/                      # Statische Assets und PWA-Manifest
├── store/                       # Zustand Store
├── types/                       # TypeScript-Typen
├── __tests__/                   # Unit-Tests
├── Dockerfile                   # Produktions-Container
├── docker-compose.yml           # Lokales und plattformfähiges Compose-Setup
├── next.config.ts               # Next.js-, Security- und Standalone-Konfiguration
└── package.json
```

## Tests und Qualitätschecks

```bash
pnpm type-check
pnpm lint
pnpm test:unit
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Die Unit-Tests decken unter anderem Schemas, State-Management, Importer und Utility-Funktionen ab. Playwright testet zentrale Abläufe auf Desktop- und Mobile-Viewport.

### Produktionsbetrieb prüfen

Die PWA verwendet `@serwist/turbopack`. Für die Prüfung des Service Workers und des Offline-Betriebs muss der Produktions-Build gestartet werden:

```bash
pnpm build
pnpm start
```

`pnpm start` startet die erzeugte Standalone-Anwendung. Nach Änderungen am Quellcode zuerst erneut `pnpm build` ausführen. Die automatisierten Browser-Tests verwenden separate Browserprofile.

### Automatische Prüfungen und Updates

Der [CI-Workflow](./.github/workflows/ci.yml) führt Installation mit festem Lockfile, TypeScript, ESLint, Unit-Tests und Produktions-Build unter Node.js 24 und 26 aus. Unter Node.js 26 startet Playwright zusätzlich den Produktionsserver und prüft Desktop- und Mobile-Abläufe. Die Tests benötigen keine echten KI-API-Keys oder SMTP-Zugangsdaten. Browserberichte werden für sieben Tage als Workflow-Artefakte aufbewahrt.

[Dependabot](./.github/dependabot.yml) prüft npm-Pakete, GitHub Actions und das Docker-Basisimage wöchentlich. Bei npm werden zusammengehörige kleinere Updates gebündelt und Änderungen der Hauptversion separat vorgeschlagen. Die GitHub Actions sind auf Commit-SHAs festgelegt. Updates werden als Pull Requests geprüft und nicht automatisch zusammengeführt.

## Bekannte Einschränkungen

- Keine integrierte Authentifizierung oder serverseitige Mandantentrennung
- Keine serverseitige Synchronisierung zwischen Browsern oder Geräten
- API- und SMTP-Zugangsdaten liegen im Browser-Speicher und sollten nur auf vertrauenswürdigen Geräten verwendet werden
- Keine PDF/A-Garantie für erzeugte Dokumente
- Ollama und SMTP müssen aus dem Container-Netzwerk erreichbar sein

## Contributing

Beiträge sind willkommen. Siehe [`CONTRIBUTING.md`](./CONTRIBUTING.md) für Entwicklungsablauf und Qualitätschecks.

```bash
git checkout -b feat/mein-feature
pnpm install --frozen-lockfile
pnpm type-check
pnpm lint
pnpm test:unit
```

## Lizenz

Dieses Projekt steht unter der **MIT License**. Siehe [`LICENSE`](./LICENSE).

---

**Job Letter Builder — Bewerbungsunterlagen unter eigener Kontrolle.**


## Backups und Import

JSON-Backups enthalten auch unvollständige Entwürfe, Dokumentauswahl, Layout, Exportoptionen und Tracker. ZIP-Backups ergänzen die tatsächlichen Dateien. Jede Datei bekommt einen stabilen ID-Pfad; gleichnamige Anhänge überschreiben sich nicht. Zertifikatsreferenzen bleiben beim Import erhalten. Fehlende Dateien werden vor dem Export gemeldet.

Die Grenzen gelten auf beiden Seiten: 10 MiB je Anhang, 50 MiB Anhänge insgesamt, 2 MiB JSON/CSV, 52 MiB entpackter Gesamtinhalt und 53 MiB ZIP-Datei. Der Import akzeptiert höchstens 200 Einträge; der Export verwendet keine zusätzlichen Verzeichniseinträge und lässt deshalb höchstens 199 Anhänge plus Bewerbungs-JSON zu. Die Extraktion prüft die tatsächliche Datenmenge während des Lesens. PDF-Import speichert eine Datei als Anhang; eine automatische OCR-Übernahme der Lebenslaufdaten ist derzeit nicht implementiert.

## Statische Analyse

React Doctor ist auf eine konkrete Version festgelegt. `pnpm doctor` prüft den vollständigen Quellcode lokal; Fehler blockieren die CI. Der zusätzliche Socket.dev-Dienst und die Score-/Share-Funktionen sind deaktiviert, die Quellenprüfung bleibt aktiv. Abhängigkeiten werden separat durch `pnpm audit` geprüft. Eng begründete Ausnahmen und die Zuordnung zum Issue-Backlog stehen in [docs/issue-resolution-2026-12.md](./docs/issue-resolution-2026-12.md).
