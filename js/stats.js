/*
  ESTATÍSTICAS DE VISITAS (Cloudflare Web Analytics, grátis e sem cookies)
  1. Cria uma conta grátis em https://dash.cloudflare.com
  2. Vai a "Analytics & Logs" → "Web Analytics" → "Add a site"
     e escreve o endereço do site (ex: danielbalsinha.github.io).
  3. A Cloudflare mostra um código com  "token": "xxxxxxxx".
     Copia só esse código (as letras e números) para dentro das aspas aqui em baixo.
  Enquanto estiver vazio, nada é enviado.
*/
const CLOUDFLARE_TOKEN = '';

if (CLOUDFLARE_TOKEN) {
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: CLOUDFLARE_TOKEN }));
  document.head.appendChild(s);
}
