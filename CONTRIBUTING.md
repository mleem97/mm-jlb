# Contributing zu Job Letter Builder

Vielen Dank für dein Interesse, zum Job Letter Builder beizutragen! 🎉

## Wie kann ich beitragen?

### 🐛 Bugs melden

1. Prüfe, ob das Problem bereits als [Issue](https://github.com/mleem97/mm-jlb/issues) existiert
2. Erstelle ein neues Issue mit:
   - Klarer Beschreibung des Problems
   - Schritte zum Reproduzieren
   - Erwartetes vs. tatsächliches Verhalten
   - Browser und Betriebssystem

### 💡 Feature Requests

1. Erstelle ein [Issue](https://github.com/mleem97/mm-jlb/issues) mit dem Label `enhancement`
2. Beschreibe das gewünschte Feature und den Anwendungsfall

### 🔀 Pull Requests

1. Forke das Repository
2. Erstelle einen Feature-Branch: `git checkout -b feat/mein-feature`
3. Installiere Dependencies: `pnpm install --frozen-lockfile`
4. Nimm deine Änderungen vor
5. Stelle sicher, dass alle Checks bestehen:

   ```bash
   pnpm type-check    # TypeScript Fehler prüfen
   pnpm lint          # Typbewusstes ESLint prüfen
   pnpm doctor        # Lokale React-Analyse ohne Score-/Socket-Dienst
   pnpm test:unit     # Unit-Tests ausführen
   pnpm build         # Build testen
   ```

   Für Änderungen an Benutzerabläufen oder PWA-Verhalten zusätzlich:

   ```bash
   pnpm exec playwright install chromium
   pnpm test:e2e
   ```

   Lokal verwendet Playwright den Entwicklungsserver. In CI wird der vorher erstellte Produktions-Build mit `pnpm start` getestet. Für eine manuelle PWA-Prüfung ebenfalls `pnpm build` und anschließend `pnpm start` verwenden.

6. Committe mit [Conventional Commits](https://www.conventionalcommits.org/de/):

   ```text
   feat: Neue Funktion hinzufügen
   fix: Bug in PDF-Export beheben
   docs: README aktualisieren
   refactor: Code-Struktur verbessern
   test: Neue Tests hinzufügen
   chore: Dependencies aktualisieren
   ```

7. Pushe deinen Branch und erstelle einen Pull Request

## Entwicklungsumgebung

### Voraussetzungen

- **Node.js 26 LTS**, Referenzversion in [`.node-version`](./.node-version); alternativ **Node.js 24 LTS ab 24.15**
- **pnpm 12.29.0**, exakt wie in `package.json` unter `packageManager` angegeben

### Setup

```bash
git clone https://github.com/mleem97/mm-jlb.git
cd mm-jlb
npm install --global pnpm@12.29.0
pnpm install --frozen-lockfile
pnpm dev
```

### Abhängigkeiten aktualisieren

Änderungen an Abhängigkeiten müssen `package.json` und das von pnpm erzeugte `pnpm-lock.yaml` gemeinsam enthalten. Das Lockfile wird nicht von Hand bearbeitet. Installationsskripte für native Pakete werden gezielt in `pnpm-workspace.yaml` unter `allowBuilds` konfiguriert; Docker kopiert diese Konfiguration vor der Installation.

Bei einem Runtime-Update `.node-version`, `engines.node`, das Docker-Basisimage und die CI-Matrix gemeinsam prüfen. Die pnpm-Version stammt aus `packageManager`; Docker und GitHub Actions übernehmen sie von dort. Auch die Installationsbeispiele in der Dokumentation aktualisieren.

Next.js und `eslint-config-next`, React und React DOM sowie die Pakete des AI SDK und von Serwist als zusammengehörige Gruppen prüfen. TypeScript 6.0 und ESLint 9 entsprechen der unterstützten Peer-Abhängigkeitskombination. Eine höhere Version allein ist kein ausreichender Grund, inkompatible Peer-Abhängigkeiten zu akzeptieren.

Der CI-Workflow prüft Node.js 24 und 26 und führt die Browser-Tests unter Node.js 26 aus. Dependabot erstellt wöchentliche Vorschläge für Pakete, Actions und das Docker-Basisimage; die Änderungen werden vor dem Zusammenführen geprüft.

### Projektstruktur

| Ordner | Inhalt |
| --- | --- |
| `app/` | Next.js App Router Seiten |
| `components/` | React-Komponenten (UI, Features, Layout) |
| `hooks/` | Custom React Hooks |
| `lib/` | Utilities, Schemas, Datenbank, Export |
| `store/` | Zustand State Management |
| `types/` | TypeScript Type Definitions |
| `__tests__/` | Unit-Tests (Vitest) |

### Code-Stil

- **TypeScript** strict mode
- **ESLint** mit `eslint-config-next`
- Vorhandene Formatierung der jeweiligen Datei beibehalten
- Funktionale React-Komponenten mit Hooks
- Deutsche UI-Texte, englischer Code

## Datenschutz-Grundsätze

Da der Job Letter Builder mit sensiblen Bewerbungsdaten arbeitet, gelten folgende Regeln:

- ❌ Keine externen API-Calls ohne explizite Nutzer-Zustimmung
- ❌ Keine Tracking-/Analytics-Services
- ❌ Keine serverseitige Datenspeicherung von Nutzerdaten
- ✅ Alle Daten bleiben im Browser (localStorage / IndexedDB)
- ✅ Datenschutz-Hinweis bei erstem Start

## Lizenz

Mit deinem Beitrag stimmst du zu, dass dieser unter der [MIT-Lizenz](LICENSE) veröffentlicht wird.
