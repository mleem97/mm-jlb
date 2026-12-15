# Issue-Backlog: technische Aufarbeitung vom 14. Dezember 2026

Diese Änderung bearbeitet die offenen Issues #4 und #7–20. Grundlage sind die konkreten Fundstellen der Tickets, die aktuelle Codebasis und reproduzierbare lokale Prüfungen. Die ursprünglichen Reports verwenden ältere Quellzeilen und teilweise andere Regelversionen. Sie sind deshalb keine aktuelle Fehlerzählung.

## Zuordnung

| Issue | Änderung und Nachweis |
|---|---|
| [#4 React Review](https://github.com/mleem97/mm-jlb/issues/4) | SMTP-Actions und KI-API mit echter Serverfreigabe; stabile Komponentenidentität; zugängliche Dialoge; natürliche Fokusreihenfolge und IME-Schutz; reduzierte Bewegung; verzögert geladene Motion-Funktionen; Seitenmetadaten und privater Builder; Hydration-Gate für gespeicherte Entwürfe. React Doctor ist fest versioniert und in CI eingebunden. |
| [#7 Zufall](https://github.com/mleem97/mm-jlb/issues/7) | Die sieben dekorativen `Math.random()`-Aufrufe im Abschlusskonfetti sind durch feste Geometrie ersetzt. Animation berücksichtigt reduzierte Bewegung und Hydration. Sitzungs- und Datensatz-IDs verwenden weiterhin kryptografische Zufallsfunktionen. |
| [#8 Funktionsdispatch](https://github.com/mleem97/mm-jlb/issues/8) | E-Mail-Vorlagen verwenden einen geschlossenen Switch und Laufzeitprüfung. `constructor`, `__proto__`, `toString` und unbekannte Vorlagen werden abgewiesen. |
| [#9 Prototype Pollution](https://github.com/mleem97/mm-jlb/issues/9) | i18n traversiert ausschließlich eigene Datenproperties. Reservierte Pfadsegmente und Getter sind gesperrt. Regressionen prüfen manipulierte Objekte und Interpolationen. |
| [#10 Object Injection](https://github.com/mleem97/mm-jlb/issues/10) | Maps, feste Optionslisten und geprüfte Array-Auswahl ersetzen offene Lookups in Formularen, Kategorien, Status, Themes, MIME-Typen und Schriftarten. ZIP-Dateien werden über geprüfte Archiveinträge gelesen. |
| [#11 Abhängigkeiten](https://github.com/mleem97/mm-jlb/issues/11) | Die Modernisierung aus PR #24 ist Ausgangspunkt. Erneutes vollständiges `pnpm audit` einschließlich Entwicklungsabhängigkeiten prüft auch den hinzugefügten React Doctor; am 14.12.2026 keine gemeldeten Advisories. Dies ist eine zeitgebundene Aussage über die verwendete Advisory-Datenbank. |
| [#12 XSS / Regex / Promise](https://github.com/mleem97/mm-jlb/issues/12) | Kontaktlinks erlauben nur validierte Mail-/Telefonwerte; Base64-Fehler werden behandelt. SplitText hat begrenzte Regex-Eingaben, private Animationsreferenzen und einen Fehlerpfad für das Warten auf Fonts. Keine manuelle HTML-Injektion im Produktcode. |
| [#13 Non-null Assertions](https://github.com/mleem97/mm-jlb/issues/13) | Assertions aus Gap-Zuordnung, Parser- und Vorschlagstests entfernt; vorhandene Werte werden ausdrücklich geprüft. Die ESLint-Regel verhindert neue Non-null-Assertions. |
| [#14 Promises](https://github.com/mleem97/mm-jlb/issues/14) | Fehlerbehandlung für Upload, Import, Kategorien, Löschen, Fotos, Autosave, manuelles Speichern, Tastaturkürzel und PWA-Installation. Asynchrone Formulare besitzen einen gemeinsamen Fehlerhandler. Gescheiterte Dateioperationen übernehmen keine scheinbar gespeicherten Metadaten. |
| [#15 Bedingungen](https://github.com/mleem97/mm-jlb/issues/15) | Korrekte optionale Map-Werte, nichtleere Tip-Tupel, validierte Theme-Werte und i18n-Interpolation einschließlich `0`/Leerstring. Job-Match verwendet seinen garantierten Stringtyp. |
| [#16 Größe / Komplexität](https://github.com/mleem97/mm-jlb/issues/16) | Schritte 1–10, Store, Import, Mail-/KI-Einstellungen und PDF-Erzeugung fachlich aufgeteilt. Die sechs PDF-Vorlagen teilen gemeinsame Abschnitte und trennen statische Styles von Layoutparametern. Zertifikatshelfer von neun auf drei Parameter umgestellt; 280 Datensätze unverändert. Reine Testdaten stehen außerhalb großer Fixture-Funktionen. Auch öffentliche Seiten, Karten, Wizard-Rahmen und PDF-Ansichten sind in benannte Abschnitte zerlegt; gemessene Ausnahmen für generierte Dateien und historische Parsergrenzen siehe unten. |
| [#17 Void-Callbacks](https://github.com/mleem97/mm-jlb/issues/17) | Typbasierte Korrektur der Callback-Körper. Funktionen mit tatsächlichem Rückgabewert bleiben erhalten. `no-confusing-void-expression` ist dauerhaft aktiv. |
| [#18 Unbenutzte Deklarationen](https://github.com/mleem97/mm-jlb/issues/18) | Laufzeitimporte und Variablen bereinigt; TypeScript-fähiges ESLint prüft den vollständigen Quellcode. Bezeichner in Funktionssignaturen sind Schnittstellenbeschreibung und bleiben erhalten. |
| [#19 Typen / Best Practices](https://github.com/mleem97/mm-jlb/issues/19) | Konkrete Store-/Canvas-/Shader-/Eventtypen, absichtliche Leerstring-Fallbacks, keine leeren Fehlerhandler, eindeutige Dokumentüberschriften, synchrone Health-/OG-/Header-Funktionen. KI-Erkennung und externe CSS-Konfiguration gesondert eingeordnet. |
| [#20 Dynamisches delete](https://github.com/mleem97/mm-jlb/issues/20) | Anhangzustand verwendet unveränderliche Map-Aktualisierungen. Keine dynamische Property-Löschung auf einem React-Zustandsobjekt. |

## Verhaltensänderungen mit Migration

### Betreiberfreigabe für KI und SMTP

`JLB_SERVER_ACCESS_KEY` ausschließlich zur Laufzeit und bei Deployments `JLB_PUBLIC_ORIGIN` beim Build sowie zur Laufzeit konfigurieren; Anleitung in README und `.env.example`. Die öffentliche Origin wird beim Build auch für Social-Preview-URLs verwendet. Ohne Freigabe bleiben lokale Funktionen verfügbar. Die neue Freigabe ist ein gemeinsamer Betreiberzugang, keine Benutzer- oder Mandantenverwaltung.

Die Sitzung ist HMAC-signiert, acht Stunden gültig und origin-gebunden. HTTPS verwendet einen Secure-/HttpOnly-/SameSite-Strict-Cookie mit `__Host-`-Präfix. Schlüsselrotation macht alte Sitzungen ungültig. 20 Entsperrversuche je Minute und Prozess begrenzen Fehlversuche. Tests prüfen manipulierte, abgelaufene, doppelte und origin-fremde Cookies sowie den Guard vor jedem SMTP-/KI-Netzwerkzugriff. Reale Mail- und KI-Aufrufe werden dabei nicht ausgeführt.

### Dateien und Entwürfe

Zertifikatdateien bleiben bis zum Speichern ein Formularentwurf. Leere Dateien werden bereits vor einer Datenbankänderung abgewiesen; ein Regressionstest prüft, dass ein fehlgeschlagener Ersatz weder die bisherige Datei noch ihre Metadaten verändert. Auswahl, Ersetzen oder Entfernen mit anschließendem Abbrechen verändert keine bestehenden Dateien. Transaktionen werden vor Metadatenänderungen abgeschlossen; Fehler bleiben sichtbar.

JSON enthält auch unvollständige Entwürfe und Einstellungen. ZIP nutzt `archivePath` und stabile IDs, sodass gleiche Dateinamen und Zertifikatsreferenzen erhalten bleiben. Der Export enthält nur referenzierte Dateien. Fehlende, leere oder übergroße Dateien werden gemeldet. Die gemeinsamen Grenzen sind 10 MiB je Datei, 50 MiB Anhänge, 2 MiB JSON/CSV, 52 MiB entpackter Gesamtinhalt, 53 MiB ZIP und 200 Archiveinträge. Der Export erzeugt keine separaten Verzeichniseinträge.

PDF-Import speichert eine lokale Anlage. Die frühere Ankündigung einer nachfolgenden OCR-Verarbeitung war nicht implementiert und wurde entfernt. Der PDF-Export unterstützt unverändert alle sechs Lebenslaufvorlagen, Deckblatt, Anschreiben und Metadaten. Ein bloßer Download erzeugt einen Tracker-Entwurf; er wird nicht als versendete Bewerbung ausgegeben.

Das Builder-Hydration-Gate mountet Formulare erst nach der ersten Browser-Hydration, damit wiederhergestellte Daten ihre Anfangswerte bilden. Auch bei gesperrtem Browserspeicher wird der Editor freigegeben. Die Start-Weiterleitung `/builder` liegt außerhalb dieses Gates und liefert weiterhin eine serverseitige HTTP-Weiterleitung nach `/intro`.

## Eng begründete Analyseeinordnungen

Es gibt keine pauschale Abschaltung von Sicherheits-, Fehler- oder Accessibility-Regeln. Die Datei `doctor.config.json` nennt nur überprüfte Kombinationen aus Regel und Pfad. Hinweise auf ähnliche JSX-Bäume bleiben sichtbar.

| Regel / Befund | Abgrenzung und Begründung |
|---|---|
| React Doctor `prefer-dynamic-import` in PDF-Modulen | Beide Produktaufrufer laden `pdfExport` ausschließlich über `await import(...)` beim Export bzw. Erstellen des Mailanhangs. Die PDF-Unterdateien bilden diesen bereits verzögerten Modulgraphen. Ein zusätzliches React.lazy pro PDF-Knoten wäre kein passender Ersatz für den PDF-Renderer. Nur diese PDF-Dateien sind ausgenommen. |
| `no-locale-format-in-render` in Schritt 7/8, Abschlussübersicht und Exporttracker | Diese Ansichten mounten innerhalb des getesteten Builder-Hydration-Gates erst im Browser. Der Benutzer sieht seine lokale Zeit. Das erzwungene Anzeigen einer Server-Zeitzone wäre hier eine Verhaltensänderung. |
| `no-create-object-url-without-revoke` in Bildkomprimierung und Anhangsvorschau | Der Komprimierer gibt die URL sowohl bei erfolgreichem Laden als auch bei Fehler frei. Die Vorschau überträgt Eigentümerschaft an einen Ref; Ersetzen, Schließen und Unmount geben Bild-URLs frei. Ein separates PDF-Fenster erhält höchstens 60 Sekunden Ladezeit. Lebenszyklus- und Fehlerpfadtests prüfen die tatsächlichen Revoke-Aufrufe. |
| `async-await-in-loop` im begrenzten ZIP-Importer | Sequenzielle Extraktion begrenzt den Speicherbedarf und zieht jede Datei vom verbleibenden gemeinsamen Bytebudget ab. Uneingeschränkte Parallelisierung würde diese Garantie aufweichen. |
| `no-array-index-as-key` für PDF-Anschreibenabsätze | Es handelt sich um einen einmalig erzeugten PDF-Dokumentbaum ohne DOM-Hydration, Eingabefelder oder veränderlichen Komponenten-Zustand. Gleichlautende Absätze sind erlaubt. Die Ausnahme gilt ausschließlich für diesen PDF-Abschnitt. |
| `no-misused-promises` beim GSAP-`onSplit` | GSAP erwartet das zurückgegebene Tween für Revert und Zeitsynchronisation. Ein Tween ist technisch thenable, hier aber der dokumentierte Rückgabevertrag und kein unbehandelter asynchroner Eventhandler. Die Ausnahme betrifft genau diese Callback-Zeile. [GSAP-Dokumentation](https://gsap.com/docs/v3/Plugins/SplitText/). |
| Längenmetrik für `pnpm-lock.yaml` | Generierte Abhängigkeitsdaten sind ausschließlich für Lizard ausgeschlossen. Dependency-Scans und `pnpm audit` berücksichtigen sie weiterhin. |
| Alte Funktionsgrößen für `hasSpecialCharacters` / `normalizeWord` | Die Funktionen enthalten jeweils eine kurze Return-Anweisung, keine 125 bzw. 130 Zeilen Geschäftslogik. Die im alten Bericht angegebene Funktionsspanne stimmt nicht mit den tatsächlichen Funktionsgrenzen überein; die genaue Ursache lässt sich daraus allein nicht nachweisen. Die tatsächlichen Funktionen bleiben geprüft. |
| `no-unused-vars` bei Typ-Signaturparametern | Namen wie `set`, `values` oder `id` beschreiben den Funktionsvertrag; sie sind keine erzeugten JavaScript-Variablen. Das TypeScript-ESLint-Regelwerk vermeidet den Fehler der reinen JavaScript-Regel. |
| Fallbacks bei optionalen Namen, Dateinamen und Texten | Ein absichtlich leerer String soll dort denselben Fallback wie ein fehlender Wert erhalten. Die überarbeiteten Stellen prüfen deshalb ausdrücklich die Textlänge. Eine bloße Ersetzung durch `??` würde leere Dateinamen oder Anzeigenamen erhalten. Zahlen- und Interpolationswerte behalten dagegen `0` und Leerstring. |
| Erkennung „VercelAI“ | Die freiwillig ausgelöste KI-Unterstützung ist eine deklarierte Produktfunktion. Provider-SDKs werden nicht entfernt, um die Erkennung zu umgehen; serverseitige Freigabe und Validierung sichern sie ab. Tests benutzen Mocks. |
| `scss_function-disallowed-list` | Weder Regelname noch eine Stylelint-Konfiguration oder -Dependency sind im Repository vorhanden. Die Fundstelle ist der Tailwind-Import. Dies ist eine nicht lokal reproduzierbare externe Analyzer-Konfiguration, keine nachgewiesene CSS-Fehlfunktion. Keine erfundene Inline-Abschaltung wurde hinzugefügt. Der tatsächliche Remote-Check wird im PR separat beurteilt. |

Die 19 zusätzlich im ersten Lauf von PR #26 gemeldeten Lizard-Funktionslängen wurden einzeln nachgemessen und durch Aufteilung behoben. Auch die noch langen Ansichten aus dem ursprünglichen Ticket wurden nachbearbeitet. Die vier öffentlichen Seiten und sieben Vorlagenminiaturen wurden zusätzlich durch instrumentierten Serverrender gegen den vorigen PR-Stand verglichen: alle 19 Vergleiche liefern bytegleiches HTML beziehungsweise unveränderte serialisierte Komponenten-Props. Der alte Eintrag „Method t“ benennt keine deklarierte 171-Zeilen-Funktion: `t` ist der Übersetzungsaufruf in der LandingPage.

Der ursprüngliche React-Review-Text in #4 ist abgeschnitten und stammt von einem anderen Regelstand. Der neue reproduzierbare Ausgangslauf von React Doctor 0.9.23 meldete 24 Fehler und 165 Warnungen auf dem unveränderten Main-Stand. Diese Werte dürfen nicht mit den 624 Meldungen des alten Reports gleichgesetzt werden. Maßgeblich sind der aktuelle vollständige Lauf, die gezielten Ausnahmen und die unabhängig bestandenen Verhaltensprüfungen.

## Externe Codacy-Konfiguration

Der erste Remote-Lauf von PR #26 meldete 394 behobene und 121 neue Fundstellen. Die neuen Meldungen wurden vollständig aus der öffentlichen Codacy-API gelesen; die GitHub-Annotationen zeigen nur einen Teil davon. Längen, echte Bedingungen, unsaubere Test-Promises und die zusätzliche CodeFactor-Komplexität im Import-Merge sind im Nachtrag bearbeitet.

Die Repository-Einstellungen vom 14. Dezember 2026 erklären die verbliebene Abweichung zur lokalen TypeScript-Analyse:

| Engine | Aktiv | Projektkonfiguration erkannt / verwendet |
|---|---|---|
| ESLint 8 (`ESLint`) | Ja, aus `Default coding standard` | Nein / Nein |
| ESLint 9 | Nein | Ja / Ja, sobald aktiviert |

Das Repository verwendet `eslint.config.mjs`, ESLint 9 und die TypeScript-Regel `@typescript-eslint/no-unused-vars`. Die alte JavaScript-Regel meldet Namen in TypeScript-Funktionssignaturen als unbenutzte Variablen. Zusätzlich werden korrekt installierte SDK-/Projekt-Typen in mehreren Remote-Meldungen als `any` aufgelöst. Die betroffenen 17 Dateien wurden lokal mit den zusätzlichen typbasierten Regeln `no-redundant-type-constituents`, `no-unnecessary-condition`, `prefer-nullish-coalescing` und `unbound-method` geprüft; nach den tatsächlichen Korrekturen bleiben dort keine Meldungen.

Die Umstellung muss in Codacy für **dieses Repository** erfolgen: ESLint 9 mit erkannter Projektkonfiguration verwenden und den veralteten ESLint-8-Lauf ersetzen. `.codacy.yaml` kann Engines nicht aktivieren oder deaktivieren. Der dokumentierte Weg ist `Code patterns → Following … → Customize`: nur die Standardzuordnung dieses Repositorys anpassen und die übrigen Werkzeug-/Regelaktivierungen erhalten. Eine Änderung des organisationsweiten Standards wäre dafür zu weitreichend. Bis die Repository-Einstellung angepasst und ein neuer Lauf abgeschlossen ist, ist ein grünes Codacy-Gate nicht nachgewiesen. Es wurden keine Legacy-`no-unused-vars`-Abschaltungen über alle Quelldateien verteilt und keine gültigen `null`-/`undefined`-Typen entfernt.

Vier weitere Legacy-Async-Meldungen wurden anhand der tatsächlichen Aufrufer geprüft:

| Gemeldeter Helfer | Fehlergrenze |
|---|---|
| `use-certificate-attachment.ts` | Der Datenbankaufruf liegt bereits in `try/catch`; der Fehler setzt Status und Meldung. |
| `uploadAttachments.ts` | Einzelne Dateifehler werden vor Ort behandelt; unerwartete Batchfehler landen in `useAttachmentUploads`, einschließlich `finally` für die Uploadsperre. |
| `downloadApplication.ts` | `useExportController` erwartet das Promise, zeigt Fehler an und setzt den Exportstatus im `finally` zurück. |
| `certificate-actions.ts` | `use-certificate-entries` erwartet Speichern/Löschen und behandelt beide Ablehnungen vor einer bestätigten UI-Änderung. |

Zusätzliche Catch-und-Rethrow-Hüllen würden diese vorhandenen Fehlergrenzen nicht verbessern. Typbasierte Promise-Regeln sowie die Speicher-/Export-Fehlerpfadtests bleiben aktiv.

Quellen: [Codacy-Werkzeugkonfiguration](https://docs.codacy.com/repositories-configure/configuring-code-patterns/), [Codacy-Konfigurationsdatei](https://docs.codacy.com/repositories-configure/codacy-configuration-file/), [Repository-Toolstatus](https://app.codacy.com/api/v3/analysis/organizations/gh/mleem97/repositories/mm-jlb/tools), [TypeScript-Regel für unbenutzte Deklarationen](https://typescript-eslint.io/rules/no-unused-vars/).

## Erreichter lokaler Prüfstand

Der abschließende Lizard-Lauf über 489 TypeScript-/TSX-Dateien erkennt 2.605 Funktionen; die längste hat 48 nicht kommentierte Codezeilen. Damit bleibt keine erkannte Funktion bei oder über 50 NLOC. Das ist eine Aussage über diese konkrete Metrik, keine Behauptung, dass jede Funktion dieselbe fachliche Komplexität hat.

Die sieben zuletzt aufgeteilten PDF-Ansichten sind über 336 Varianten mit ihrem vorherigen React-PDF-Elementbaum verglichen worden. Elementtypen, Props, Styles, Texte, Reihenfolge und Keys stimmen vollständig überein. Alle sechs Lebenslaufvorlagen bestehen zusätzlich die vorhandenen echten PDF-Render-Tests. Die globale Fehlerseite liefert in vier Fehler-ID-Varianten dasselbe HTML und behält ihren Reset-Callback.

Der gemeinsame lokale Lauf besteht TypeScript, ESLint und 521 Tests in 60 Dateien. React Doctor 0.9.23 meldet 0 Fehler und 5 verbleibende Hinweise auf ähnliche JSX-Bäume; die Hinweise bleiben sichtbar.

## Prüfungen

```bash
pnpm install --frozen-lockfile
pnpm type-check
pnpm lint
pnpm doctor
pnpm test:unit
pnpm audit
pnpm build
pnpm exec playwright install --with-deps chromium
pnpm test:e2e
```

Die ersten sieben Befehle sind unabhängig von echten SMTP-/KI-Zugängen ausführbar. Browser- und Docker-Prüfungen haben eigene CI-Jobs. Ein fehlender Browser, ein gesperrter Download oder ein nicht gestarteter Remote-Workflow zählt nicht als bestandener Test. Der PR nennt den tatsächlich erreichten Prüfstand.
