Portfolio – Goumou Raphael

Ultimo aggiornamento: 12/08/2025 (EU/Rome)

Sito portfolio personale di Goumou Raphael (Full Stack Developer, Roma).
UI responsive, dark mode con switch manuale + auto prefers-color-scheme, testimonianze con carosello mobile (frecce + pallini) e griglia su desktop, Google Maps accanto al form contatti, icone social visibili e brandizzate, SEO base (Open Graph/Twitter) e Google Analytics 4.

— Live: https://raphaelgoumou.com (imposta il dominio quando pubblichi)

🔧 Caratteristiche

Design responsive e tipografia leggibile

Tema chiaro/scuro: toggle con persistenza localStorage + rispetto di prefers-color-scheme

Portfolio progetti con pulsanti Dettagli collegati a GitHub

Contatti + Mappa: embed Google Maps della sede

Testimonianze: carosello su mobile, griglia 2–3 colonne su desktop; frecce e pallini accessibili

Icone social visibili (colori ufficiali)

SEO: meta description, canonical, OG/Twitter image/title/description

GA4: snippet pronto (da sostituire Measurement ID)

📁 Struttura

/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  ├─ app.js               # menu mobile, dark mode, smooth scroll, link progetti
│  └─ app-testimonials.js  # frecce + pallini carosello testimonianze (mobile)
├─ img/
│  ├─ favicon.ico
│  ├─ IMG_2261.JPG
│  ├─ og-cover.jpg
│  ├─ ist_1.jpg  ist_2.jpg  ist_3.jpg  its_4.jpg
│  └─ ... (thumb del portfolio)

▶️ Avvio locale

Serve un server statico (per i link e gli asset). Alcune opzioni:

VS Code – Live Server

Installa l’estensione Live Server

Clic destro su index.html → Open with Live Server

Python (già installato su macOS/Linux/WSL)

python3 -m http.server 5173
# poi apri http://localhost:5173

Node (serve)

npx serve -p 5173 .

⚙️ Configurazione

1) SEO & Dominio

In index.html:

<link rel="canonical" href="https://raphaelgoumou.com/" />
<meta property="og:url" content="https://raphaelgoumou.com/" />
<meta property="og:image" content="https://raphaelgoumou.com/og-cover.jpg" />

Sostituisci gli URL con il tuo dominio effettivo (HTTPS). Prepara una og-cover.jpg (1200×630px consigliato).

2) Google Analytics 4

Sostituisci G-XXXXXXXXXX con il Measurement ID del tuo property GA4:

<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>

Nota: per conformità GDPR valuta un cookie banner e l’anonymize IP.

3) Link progetti (pulsanti “Dettagli”)

In js/app.js aggiorna le costanti con i link finali (repo GitHub o deploy Vercel/Netlify):

const PROJECT_LINKS = {
  ecommerce: 'https://github.com/ggoumou254/<repo-ecommerce-o-demo>',
  admin:     'https://github.com/ggoumou254/<repo-admin-o-demo>',
  creative:  'https://github.com/ggoumou254/<repo-portfolio-o-demo>',
  booking:   'https://github.com/ggoumou254/<repo-booking-o-demo>',
  landing:   'https://github.com/ggoumou254/<repo-landing-o-demo>',
  invoices:  'https://github.com/ggoumou254/<repo-invoices-o-demo>'
};

Se non hai ancora i repo, restano le ricerche per parola chiave su GitHub.

4) Social

Nel <header> sostituisci gli URL con i tuoi profili reali (Facebook/Instagram/LinkedIn/X/GitHub).

5) Google Maps (Roma, Labaro)

In index.html è impostato:

<iframe src="https://www.google.com/maps?q=Via%20Monti%20della%20Valchetta%2013%2C%2000188%20Roma%20RM&output=embed"></iframe>

Per cambiare indirizzo, sostituisci la query q=... e i link di Apri su Maps / Indicazioni sotto la mappa.
Se vuoi usare coordinate, formatta così: https://www.google.com/maps?q=<lat>,<lng>&output=embed.

🧩 Tecnologie & Pattern

HTML5 semantico, ARIA per accessibilità

CSS (variabili, layout grid/flex, scroll-snap, breakpoint 640/768/1200)

JS vanilla:

dark mode (toggle + preferenze OS, localStorage),

menu mobile (aria-expanded),

smooth scroll,

collegamento dinamico dei pulsanti Dettagli,

carosello testimonianze (mobile) con frecce e pallini (app-testimonials.js).

Accessibilità: pulsanti navigazione carosello focusabili, aria-label su elementi interattivi, colori con buon contrasto.

🚀 Deploy

Vercel: importa repo → framework Other → build skipped (static) → dominio custom.

Netlify: drag & drop della cartella o collega repo → Publish directory: radice (/).

Cloudflare Pages / GitHub Pages: statico, nessuna build necessaria.

Ricorda di aggiornare canonical, og:url e asset assoluti al dominio finale.

🖼️ Ottimizzazione immagini

Comprime JPG/PNG (es. Squoosh).

Mantieni dimensioni ragionevoli (≤ 1600px lato lungo).

Aggiungi loading="lazy" alle immagini non above-the-fold.

Fornisci alt descrittivi per SEO/Accessibilità.

✅ Checklist di rilascio

🗂️ Changelog

12/08/2025

Testimonianze: carosello mobile (frecce + pallini) / griglia desktop

Mappa Google accanto al form, stessa altezza

Social brandizzati e visibili

Dark mode manuale + auto

SEO base + GA4 snippet

📄 Licenza

Distribuito sotto licenza MIT. Modifica liberamente mantenendo i crediti nel README.

