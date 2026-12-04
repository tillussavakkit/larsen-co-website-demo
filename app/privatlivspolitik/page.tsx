import Link from 'next/link';
import { createPageMetadata } from '@/lib/page-metadata';
import { company } from '@/data/site';

export const metadata = createPageMetadata({
  title: 'Privatlivspolitik',
  description: 'Læs om, hvordan Larsen & Co. behandler og beskytter personoplysninger på hjemmesiden.',
  path: '/privatlivspolitik',
});

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="legal-page">
      <div className="legal-page__hero">
        <div className="shell">
          <p className="eyebrow">Larsen &amp; Co. · Personoplysninger</p>
          <h1>Privatlivspolitik</h1>
          <p>Sådan behandler vi dine personoplysninger, når du besøger vores hjemmeside eller kontakter os.</p>
        </div>
      </div>

      <article className="legal-page__body shell">
        <p className="legal-page__updated">Senest opdateret: 4. december 2026</p>

        <h2>1. Dataansvarlig</h2>
        <p>
          Larsen &amp; Co. i Nuuk er dataansvarlig for behandlingen af personoplysninger i forbindelse med hjemmesiden larsenco.gl. Du kan kontakte os via vores <Link href="/kontakt">kontaktside</Link> eller på telefon <a href={company.phoneHref}>{company.phone}</a>.
        </p>
        <p>
          Vi behandler personoplysninger efter de regler, der gælder i Grønland, herunder persondataloven for Grønland (anordning nr. 1238 af 14. oktober 2016 med senere ændringer).
        </p>

        <h2>2. Hvilke oplysninger behandler vi?</h2>
        <ul>
          <li><strong>Henvendelser:</strong> Navn, e-mailadresse, besked og eventuelle frivillige oplysninger om firma, telefonnummer og opgavetype.</li>
          <li><strong>Tekniske oplysninger:</strong> IP-adresse, tidspunkt for anmodninger og tekniske oplysninger om browser og enhed, i det omfang de behandles ved drift, fejlsøgning og beskyttelse mod misbrug.</li>
          <li><strong>Administration:</strong> For autoriserede CMS-brugere behandles navn, e-mailadresse, adgangs- og sessionsoplysninger samt oplysninger om handlinger i administrationen.</li>
        </ul>
        <p>Undlad venligst at sende CPR-numre, helbredsoplysninger eller andre følsomme oplysninger via kontaktformularen.</p>

        <h2>3. Formål og behandlingsgrundlag</h2>
        <p>Vi behandler oplysninger for at besvare henvendelser, udarbejde tilbud, håndtere aftaler, drive hjemmesiden sikkert og administrere adgang til CMS.</p>
        <p>Grundlaget er efter omstændighederne nødvendige skridt inden en aftale eller opfyldelse af en aftale, vores berettigede interesse i at besvare henvendelser og sikre driften, eller opfyldelse af retlige forpligtelser, jf. persondatalovens § 6.</p>
        <p>Navn, e-mail og besked er nødvendige for at sende kontaktformularen. De øvrige felter er frivillige. Du kan også kontakte os telefonisk.</p>

        <h2>4. Modtagere og tekniske leverandører</h2>
        <p>Oplysninger kan tilgås af relevante medarbejdere og autoriserede leverandører i det omfang, det er nødvendigt for deres opgaver. Hjemmesidens tekniske løsning omfatter:</p>
        <ul>
          <li><strong>Netlify:</strong> Hosting, levering af hjemmesiden og teknisk drift.</li>
          <li><strong>Resend:</strong> Levering af e-mails fra kontaktformularen og e-mails til nulstilling af administratorers adgangskoder.</li>
          <li><strong>Supabase:</strong> Database og medielagring til hjemmesidens CMS, herunder administratoroplysninger.</li>
          <li><strong>BB Digital ApS:</strong> Teknisk udvikling og vedligeholdelse af hjemmesiden.</li>
        </ul>
        <p>Kontaktformularens indhold sendes som e-mail til Larsen &amp; Co. og gemmes ikke særskilt i hjemmesidens CMS-database. Oplysninger kan desuden videregives, hvis lovgivningen kræver det.</p>
        <p>Brug af internationale leverandører kan indebære behandling af oplysninger uden for Grønland. Sådan behandling skal ske i overensstemmelse med de gældende regler om beskyttelse og overførsel af personoplysninger. Kontakt os for yderligere information om leverandører og overførsler.</p>

        <h2>5. Opbevaring og sikkerhed</h2>
        <p>Oplysninger opbevares, så længe det er nødvendigt for formålet, herunder behandling af henvendelser, opfølgning på aftaler, sikker drift og opfyldelse af lovkrav. Opbevaringstiden afhænger af den enkelte sag, oplysningerne og eventuelle lovpligtige frister. Herefter skal oplysningerne slettes eller anonymiseres, når der ikke længere er et sagligt behov.</p>
        <p>Hjemmesiden anvender blandt andet adgangsbegrænsning til CMS, krypterede forbindelser og validering af kontaktformularen for at beskytte oplysninger mod uvedkommende adgang og misbrug.</p>

        <h2>6. Dine rettigheder</h2>
        <p>Efter persondataloven for Grønland kan du blandt andet have ret til indsigt i oplysninger om dig, til at få urigtige oplysninger rettet, til at få oplysninger slettet eller blokeret, når betingelserne er opfyldt, og til at gøre indsigelse mod behandling. Hvis behandlingen bygger på samtykke, kan du tilbagekalde samtykket.</p>
        <p>Du kan gøre brug af dine rettigheder ved at kontakte Larsen &amp; Co. Vi kan have behov for at bekræfte din identitet, før vi besvarer en anmodning.</p>
        <p>Du kan også klage til <a href="https://www.datatilsynet.dk/">Datatilsynet</a>, der fører tilsyn med persondataloven i Grønland.</p>

        <h2>7. Cookies og ændringer</h2>
        <p>Læs mere om de tekniske cookies på hjemmesiden i vores <Link href="/cookies">cookiepolitik</Link>. Vi opdaterer denne politik, hvis behandlingen af oplysninger eller de relevante regler ændres.</p>
      </article>
    </main>
  );
}
