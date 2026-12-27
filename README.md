# Fruit Legends v0.1.0
Et nettbasert spill designet og utviklet av Brage studio.

Brage – kreativ leder. Originalt, norsk, nettbasert åpen-verden-eventyr for barn. Three.js + TypeScript + Vite. M0/M1 vedtatt 25.12.2026. M2.1–M2.6 første implementasjon, M2.7 venter på fysisk godkjenning.

## Kjør
`npm ci`, `npm run dev`, `npm run build`. Modelltester: `node --test tests/world.test.mjs` (Node 24). Ingen serverdatabase, login i spillet, eksterne spillressurser eller kjøp. Hosting kan kreve tilgang til privat Site. Lokal fremdrift per nettleser.

## Implementert
8 øyer: Hovedøya, Fruktøya, Isøya, Himmeløya (svevende), Skatteøya, Mørkeøya, Monsterøya, Tempeløya. Tre første prioriterte øyer med aktivt innhold (Hovedøya, Fruktøya, Skatteøya); de andre har forenklet terreng/landemerker. Styrespak, drag-kamera, løp, hopp, original eventyrhelt, gummikraft med strekk og visuelt slag, skyflyging, ildprosjektil, fruktsamling og kraftbytte, trevirke og bygging, skatter, enkel landsbyboer og steinvokter. Enkel lokal lagring. Minikart og stort kart. PWA manifest og nettverksførst service worker. Ikke verifisert offline.

## Avvik og backlog
- Fotografert figur identifisert som eksisterende animefigur; ikke kopiert. Original stilisert helt med stort hode og eget farge- og klesdesign, ikke 3D-skanning. Brage bør godkjenne den.
- Gummislag og ild er forenklede, ikke full fysikk. Ingen full kollisjon med trær/hus, ingen separat klatreanimasjon eller klatremekanikk.
- Is, skygge og tyngdekraft vises som låste i menyen, ikke implementert; flere oppdrag, sjefer, grotteinteriør, mer detaljert innhold på alle øyer, utvidet byggesystem senere.
- Nettleser-QA: Chrome i skyen rapporterte at WebGL-kontekst ikke kunne opprettes (GPU deaktivert). Dermed ikke fysisk eller visuell akseptanseverifisert på iOS. Typekontroll, produksjonsbygg og Node-modelltester er tekniske kontroller, ikke bevis på full spillbarhet i Safari.
- PWA/hjemmeskjerm må testes på iPhone og iPad.

## Akseptanse M2.7
Åpne Safari på begge enheter, snu liggende, start spillet. Test styrespak og kameradrag samtidig, gå/løp/hopp, samle Gummi ved start og Sky øst for stien, bytt kraft, bruk slag og fly, fly til Fruktøya og Skatteøya, finn skatt og Ild, bygg et hus fra menyen på hovedøya. Sjekk alle øyene på kartet, snakk med landsbyboer, test steinvokter, last inn siden på nytt og se at frukter og hus består. Rapportér skjermmodell, iOS-versjon, eventuelle feil og Brages egen vurdering.

## v0.2.0 – Bygg ditt rike (testkandidat)
Originalt sandbox-inspirert kongerike: åtte byggedeler, høstbare ved- og steinnoder som vokser tilbake, plasseringsforhåndsvisning med rutenett-snap og rotasjon, materialkostnader og kollisjon for spillerbygde murer og hus. Frivillig flaggforsvar med to bølger, vakttårn og belønninger; ingen flerspiller eller tap av bygninger. Tidligere lagring migreres med nye standardverdier. Øyene og eksisterende frukter beholdes. Inspirasjonen er den generelle samle–bygge–forsvare-løkken, ikke en kopi av en eksisterende verden, figur eller grafikk. Fysisk mobiltest er fortsatt åpen.

Akseptanse: samle ved/stein med to trykk; bygg mur, roter og plasser; sjekk avvisning ved manglende ressurser og på opptatt rute; gå rundt muren og gjennom porten; bygg vakttårn; start forsvarsutfordring fra byggemenyen, bruk Gummikraft/Ild, sjekk belønning ved seier; last siden på nytt og sjekk at bygg og ressurser er lagret. Ingen automatisk sammenslåing til main før godkjenning.
