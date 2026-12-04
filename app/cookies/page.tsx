import Link from 'next/link';
import { createPageMetadata } from '@/lib/page-metadata';
import { company } from '@/data/site';

export const metadata = createPageMetadata({
  title: 'Cookiepolitik',
  description: 'Læs om nødvendige cookies på larsenco.gl og om, hvordan du administrerer dem.',
  path: '/cookies',
});

export default function CookiePolicyPage() {
  return (
    <main id="main-content" className="legal-page">
      <div className="legal-page__hero">
        <div className="shell">
          <p className="eyebrow">Larsen &amp; Co. · Cookies</p>
          <h1>Cookiepolitik</h1>
          <p>Information om hjemmesidens brug af cookies og dine muligheder for at administrere dem.</p>
        </div>
      </div>

      <article className="legal-page__body shell">
        <p className="legal-page__updated">Senest opdateret: 4. december 2026</p>

        <h2>1. Hvad er cookies?</h2>
        <p>Cookies er små datafiler, som en hjemmeside kan gemme i din browser. De kan blandt andet bruges til at opretholde en sikker login-session.</p>

        <h2>2. Hvordan bruger vi cookies?</h2>
        <p>Hjemmesiden er indrettet til kun at bruge nødvendige cookies til administration og sikkerhed. Den almindelige offentlige del af hjemmesiden kræver ikke login. Vi har ikke integreret cookies til annoncering, profilering eller besøgsstatistik i hjemmesidens kode.</p>
        <p>Derfor er der ikke et samtykkebanner til valg af statistik- eller markedsføringscookies. Hvis sådanne cookies senere tilføjes, skal denne politik og samtykkeløsningen opdateres, inden de tages i brug.</p>

        <h2>3. Nødvendige cookies</h2>
        <div className="legal-page__cookie">
          <h3><code>better-auth.session_token</code></h3>
          <p><strong>Udbyder:</strong> Larsen &amp; Co. via Better Auth (førstepart).</p>
          <p><strong>Formål:</strong> Identificerer en autoriseret administrators login-session, så administrationen kan fungere sikkert.</p>
          <p><strong>Varighed:</strong> Som udgangspunkt 7 dage fra oprettelse eller fornyelse af sessionen; sessionen kan afsluttes ved logout.</p>
        </div>
        <div className="legal-page__cookie">
          <h3><code>better-auth.dont_remember</code></h3>
          <p><strong>Udbyder:</strong> Larsen &amp; Co. via Better Auth (førstepart).</p>
          <p><strong>Formål:</strong> Kan anvendes af loginsystemet, hvis en session ikke skal huskes efter lukning af browseren.</p>
          <p><strong>Varighed:</strong> Browsersessionen.</p>
        </div>
        <p>Cookie-navne kan have sikkerhedspræfikset <code>__Secure-</code> ved HTTPS. Cookies til login anvendes ikke til annoncering eller sporing af almindelige besøgende.</p>

        <h2>4. Tekniske oplysninger og eksterne links</h2>
        <p>Tekniske serverlogs, herunder IP-adresser, kan behandles i forbindelse med hosting og sikker drift, uanset om cookies bruges. Når du følger links til andre hjemmesider, gælder deres egne cookie- og privatlivspolitikker.</p>

        <h2>5. Sådan sletter eller blokerer du cookies</h2>
        <p>Du kan slette eller blokere cookies i indstillingerne for din browser. Sletter du login-cookies, skal du muligvis logge ind igen. Blokerer du nødvendige cookies, kan administrationen holde op med at fungere.</p>

        <h2>6. Kontakt og privatliv</h2>
        <p>Spørgsmål om cookies kan rettes til Larsen &amp; Co. via vores <Link href="/kontakt">kontaktside</Link> eller telefon <a href={company.phoneHref}>{company.phone}</a>. Læs også vores <Link href="/privatlivspolitik">privatlivspolitik</Link> for information om personoplysninger og dine rettigheder.</p>
      </article>
    </main>
  );
}
