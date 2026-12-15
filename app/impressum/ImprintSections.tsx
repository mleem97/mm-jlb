import { ObfuscatedText } from "@/components/ObfuscatedText";
import { LegalCard } from "../legal/LegalCard";

export function ImprintProviderCard() {
  return (
    <LegalCard>
      <div>
        <h2 className="text-lg font-semibold mb-2">Diensteanbieter</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <ObfuscatedText
            encoded="TWV5ZXIgTWVkaWEKQW0gRnJpZWRyaWNoLUViZXJ0LVBhcmsgMWEKMzExNTcgU2Fyc3RlZHQKRGV1dHNjaGxhbmQ="
            multiline
            revealLabel="Adresse anzeigen"
          />
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Kontaktmöglichkeiten</h2>
        <div className="text-sm text-muted-foreground leading-relaxed">
          <ObfuscatedText
            label="E-Mail-Adresse:"
            encoded="a29udGFrdEBtZXllcm1lZGlhLmV1"
            asLinkType="mailto"
            revealLabel="E-Mail anzeigen"
          />
          <ul className="mt-2 space-y-1">
            <li>Kontaktformular: Über diese Website verfügbar</li>
            <li>
              GitHub Issue:
              <a
                href="https://github.com/mleem97/mm-jlb/issues/new/choose"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
              >
                Issue erstellen
              </a>
            </li>
            <li>Reaktionszeit: i.d.R. innerhalb von 24 Stunden an Werktagen</li>
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Vertretungsberechtigte Person</h2>
        <p className="text-sm text-muted-foreground">Marvin Lee Meyer</p>
      </div>
    </LegalCard>
  );
}

export function ImprintTaxCard() {
  return (
    <LegalCard>
      <div>
        <h2 className="text-lg font-semibold mb-2">Umsatzsteuer</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Kleinunternehmen gemäß § 19 UStG<br />
          Keine Umsatzsteuer-ID erforderlich
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Zuständige Kammer</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <ObfuscatedText
            encoded="SUhLIEhhbm5vdmVyClNjaGlmZmdyYWJlbiA0OSwgMzAxNzUgSGFubm92ZXI="
            multiline
            revealLabel="Adresse anzeigen"
          />
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <ObfuscatedText
            encoded="TWFydmluIExlZSBNZXllcgpBbSBGcmllZHJpY2gtRWJlcnQtUGFyayAxYQozMTE1NyBTYXJzdGVkdA=="
            multiline
            revealLabel="Adresse anzeigen"
          />
        </p>
      </div>
    </LegalCard>
  );
}

export function ImprintDisputeCard() {
  return (
    <LegalCard>
      <div>
        <h2 className="text-lg font-semibold mb-2">EU-Streitschlichtung</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
          <br />
          <a
            href="https://ec.europa.eu/consumers/odr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
          >
            EU-Online-Streitbeilegung (OS) Plattform
          </a>
          <br />
          Unsere E-Mail-Adresse finden Sie oben im Impressum.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>
    </LegalCard>
  );
}
