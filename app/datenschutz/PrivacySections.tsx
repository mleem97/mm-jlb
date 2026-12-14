import { ObfuscatedText } from "@/components/ObfuscatedText";

export function PrivacyController() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">1. Verantwortlicher</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <ObfuscatedText
                    encoded="TWV5ZXIgTWVkaWEKQW0gRnJpZWRyaWNoLUViZXJ0LVBhcmsgMWEKMzExNTcgU2Fyc3RlZHQKRGV1dHNjaGxhbmQ="
                    multiline
                    revealLabel="Adresse anzeigen"
                  />
                </p>
                <div className="text-sm text-muted-foreground leading-relaxed mt-3">
                  <ul className="space-y-1">
                    <li>
                      <ObfuscatedText
                        label="Telefon:"
                        encoded="MDUwNjYgNjk1IDU3IDgzIC0gKEtlaW4gU3VwcG9ydCk="
                        asLinkType="tel"
                        revealLabel="Telefon anzeigen"
                      />
                    </li>
                    <li>
                      <ObfuscatedText
                        label="E-Mail:"
                        encoded="a29udGFrdEBtZXllcm1lZGlhLmV1"
                        asLinkType="mailto"
                        revealLabel="E-Mail anzeigen"
                      />
                    </li>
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
                    <li>
                      Website:
                      <a
                        href="https://meyermedia.eu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 text-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
                      >
                        meyermedia.eu
                      </a>
                    </li>
                  </ul>
                </div>
              </div>);
}

export function PrivacyLocalData() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">2. Erhebung und Speicherung personenbezogener Daten</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  2.1 Beim Besuch der Website: Beim Aufrufen unserer Website werden durch den auf
                  Ihrem Endgerät verwendeten Browser automatisch Informationen an den Server unserer
                  Website gesendet. Diese Informationen werden temporär in einem Logfile gespeichert.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  Wir vermeiden so weit wie möglich die Verarbeitung personenbezogener Daten auf unseren
                  Servern. Sollte sich dies nicht vermeiden lassen (auch nur temporär), aktualisieren wir
                  die nachfolgende Liste.
                </p>
                <div className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Liste der serverseitigen Verarbeitungen (derzeit keine):
                  <ul className="mt-2 list-disc list-inside space-y-1">
                    <li>Derzeit keine Einträge</li>
                  </ul>
                </div>
                <div className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Folgende Informationen werden dabei erfasst und bis zur automatisierten Löschung gespeichert:
                  <ul className="mt-2 list-disc list-inside space-y-1">
                    <li>IP-Adresse des anfragenden Rechners</li>
                    <li>Datum und Uhrzeit des Zugriffs</li>
                    <li>Name und URL der abgerufenen Datei</li>
                    <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
                    <li>Verwendeter Browser und ggf. das Betriebssystem</li>
                  </ul>
                </div>
              </div>);
}

export function PrivacyCookies() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">3. Verwendung von Cookies</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  3.1 Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die im
                  Browser bzw. vom Browser auf dem Computersystem des Nutzers gespeichert werden.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  3.2 Wir verwenden folgende Arten von Cookies:
                </p>
                <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground leading-relaxed space-y-1">
                  <li>Serverfreigabe: Nach Eingabe des Betreiber-Zugangsschlüssels wird die Berechtigung für optionale KI- und Mailfunktionen acht Stunden lang in einem signierten HttpOnly-Cookie gespeichert. Dieses Cookie enthält keine Bewerbungsdaten. Die lokale Bearbeitung benötigt diese Freigabe nicht.</li>
                  <li>Darstellung: Der Dark/Light Mode kann den Systemeinstellungen folgen oder von Ihnen gewählt werden. Die Auswahl wird lokal im Browser gespeichert.</li>
                </ul>
              </div>);
}

export function PrivacyContact() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">4. Kontaktaufnahme</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  4.1 Bei der Kontaktaufnahme mit uns (z. B. per Kontaktformular oder E-Mail) werden
                  die von Ihnen mitgeteilten Daten von uns gespeichert, um Ihre Fragen zu bearbeiten
                  und mögliche Anschlussfragen zu beantworten.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  4.2 Die in diesem Zusammenhang anfallenden Daten löschen wir, nachdem die Speicherung
                  nicht mehr erforderlich ist, oder schränken die Verarbeitung ein, falls gesetzliche
                  Aufbewahrungspflichten bestehen.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  4.3 LinkedIn-/XING- und Bewerbungsimporte werden im Browser verarbeitet. Hochgeladene PDFs werden als lokale Anhänge gespeichert; eine automatische OCR-Auswertung ist derzeit nicht vorhanden. Es findet dafür keine Übertragung an einen Caching-Server oder S3-Zwischenspeicher statt.
                </p>
              </div>);
}

export function PrivacyLegalBasis() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">5. Rechtsgrundlage der Datenverarbeitung</h2>
                <ul className="list-disc list-inside text-sm text-muted-foreground leading-relaxed space-y-1">
                  <li>Art. 6 Abs. 1 lit. f DSGVO: Wahrung berechtigter Interessen (Bereitstellung und Sicherheit der Website).</li>
                  <li>Art. 6 Abs. 1 lit. b DSGVO: Vertragserfüllung oder vorvertragliche Maßnahmen.</li>
                  <li>Art. 6 Abs. 1 lit. a DSGVO: Verarbeitung aufgrund Ihrer Einwilligung.</li>
                </ul>
              </div>);
}

export function PrivacySharing() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">6. Weitergabe von Daten</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  6.1 Eine Übermittlung Ihrer persönlichen Daten an Dritte zu anderen als den im
                  Folgenden aufgeführten Zwecken findet nicht statt.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  6.2 Wir geben Ihre persönlichen Daten nur an Dritte weiter, wenn:
                </p>
                <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground leading-relaxed space-y-1">
                  <li>Sie ausdrücklich eingewilligt haben (Art. 6 Abs. 1 lit. a DSGVO).</li>
                  <li>Die Weitergabe zur Erfüllung eines Vertrags erforderlich ist (Art. 6 Abs. 1 lit. b DSGVO).</li>
                  <li>Eine gesetzliche Verpflichtung zur Weitergabe besteht (Art. 6 Abs. 1 lit. c DSGVO).</li>
                </ul>
              </div>);
}

export function PrivacyHosting() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">7. Hosting</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  7.1 Unsere Website wird extern gehostet. Die personenbezogenen Daten, die auf
                  dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  7.2 Das Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren Kunden
                  (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten
                  Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter
                  (Art. 6 Abs. 1 lit. f DSGVO).
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  7.3 Hosting bei Anbietern aus Drittstaaten: Der App-Host ist Vercel, der DNS-Provider ist
                  Cloudflare. Wir achten soweit wie möglich darauf, dass unsere Dienste in der EU gehostet
                  werden. Aufgrund der technischen Funktionsweise der DNS-Infrastruktur und der globalen
                  Routing-Architektur von Vercel/Cloudflare kann jedoch nicht ausgeschlossen werden, dass
                  technisch notwendige Daten in Einzelfällen auch in Drittstaaten verarbeitet werden.
                </p>
              </div>);
}

export function PrivacyRights() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">8. Ihre Rechte als betroffene Person</h2>
                <ul className="list-disc list-inside text-sm text-muted-foreground leading-relaxed space-y-1">
                  <li>Auskunftsrecht (Art. 15 DSGVO)</li>
                  <li>Berichtigungsrecht (Art. 16 DSGVO)</li>
                  <li>Löschungsrecht (Art. 17 DSGVO)</li>
                  <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                  <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
                  <li>Widerspruchsrecht (Art. 21 DSGVO)</li>
                  <li>Beschwerderecht bei einer Aufsichtsbehörde</li>
                </ul>
              </div>);
}

export function PrivacyRetention() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">9. Speicherdauer</h2>
                <ul className="list-disc list-inside text-sm text-muted-foreground leading-relaxed space-y-1">
                  <li>Wir speichern personenbezogene Daten nur so lange, wie dies für die Erfüllung der verfolgten Zwecke erforderlich ist oder sofern dies durch Gesetze vorgeschrieben ist.</li>
                  <li>Logfiles werden nach spätestens 7 Tagen automatisch gelöscht.</li>
                  <li>Kontaktdaten werden nach Abschluss der Kommunikation bzw. nach Ende der Geschäftsbeziehung gelöscht, soweit keine gesetzlichen Aufbewahrungspflichten bestehen.</li>
                </ul>
              </div>);
}

export function PrivacySecurity() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">10. Sicherheit</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  10.1 Wir treffen nach Maßgabe des Art. 32 DSGVO unter Berücksichtigung des Stands
                  der Technik angemessene technische und organisatorische Maßnahmen, um ein dem Risiko
                  angemessenes Schutzniveau zu gewährleisten.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  10.2 Unsere Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung eine
                  SSL- bzw. TLS-Verschlüsselung.
                </p>
              </div>);
}

export function PrivacyPolicyChanges() {
  return (<div>
                <h2 className="text-lg font-semibold mb-2">11. Änderungen dieser Datenschutzerklärung</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  11.1 Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets
                  den aktuellen rechtlichen Anforderungen entspricht.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  11.2 Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  Bei Fragen zum Datenschutz kontaktieren Sie uns unter:{" "}
                  <ObfuscatedText
                    encoded="a29udGFrdEBtZXllcm1lZGlhLmV1"
                    asLinkType="mailto"
                    revealLabel="E-Mail anzeigen"
                  />
                </p>
              </div>);
}
