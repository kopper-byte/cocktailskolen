// Tegner app-ikonerne som PNG: gravhunden med en drink på ryggen. Kræver Playwright, som ikke er en del af projektet.
// Skift tallet i filnavnene (også i manifest og index.html), når tegningen ændres. Så ser telefonen, at ikonet er nyt.
const { chromium } = require('playwright');
const S = 'stroke-linecap="round" stroke-linejoin="round" fill="none"';
const motiv = `
<path d="M-31 0L30 -1 58 -5 26 4-18 4Z" fill="#d8d2bf"/>
<path d="M-31 -20Q-42 -24 -43 -37" ${S} stroke="#8a4a22" stroke-width="4.400"/>
<path d="M-31 -12V0H-23.500V-12ZM11 -12V0H18.500V-12Z" fill="#5f3013"/>
<path d="M-34 -19Q-34 -29 -24 -29H7Q14 -30 16 -39Q18 -52 29 -52Q35 -52 38 -46L52 -40Q55 -35.500 49 -34.500L35 -33Q30 -30 28.500 -22Q26 -8 15 -8H-24Q-34 -8 -34 -19Z" fill="#8a4a22"/>
<path d="M-22 -12V0H-14V-12ZM19.500 -15V0H27.500V-18Z" fill="#8a4a22"/>
<path d="M-33.500 -15Q-31 -8 -24 -8H15Q24 -8 27.500 -16Q14 -12 -33.500 -15Z" fill="#5f3013"/>
<path d="M23 -49.500Q14 -47 14.500 -35Q15.500 -25 22 -27Q28.500 -31 27.500 -45Z" fill="#5a2c11"/>
<circle cx="35" cy="-43.500" r="2" fill="#17171a"/><circle cx="52" cy="-39" r="3" fill="#17171a"/>
<path d="M16 -29.500Q23 -25 31 -28" ${S} stroke="#d63a26" stroke-width="4.800"/>
<g transform="translate(-9 -30)"><path d="M-22 -42H22L0 -17Z" fill="#fff"/><path d="M-17.600 -37H17.600L0 -17Z" fill="#e2402b"/><path d="M4 -37H17.600L0 -17Z" fill="#a81f1c"/>
<path d="M13 -54L-5 -32" ${S} stroke="#8a4a22" stroke-width="2.200"/><circle cx="0" cy="-38" r="5" fill="#7b9a2e"/><circle cx="-1.700" cy="-36" r="1.800" fill="#17171a"/>
<path d="M-22 -42H22L0 -17Z" ${S} stroke="#17171a" stroke-width="2.600"/><path d="M0 -17V-1" ${S} stroke="#17171a" stroke-width="2.800"/><path d="M-11 1Q0 -4 11 1Z" fill="#17171a" stroke="#17171a"/></g>`;
const tegning = (str, skala) => `<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${str}" height="${str}" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#f6c81e"/><path d="M0 72Q34 64 100 71V100H0Z" fill="#f4efdf"/>
<g transform="translate(50 51) scale(${skala}) translate(-5 41)">${motiv}</g></svg>`;
(async () => {
  const b = await chromium.launch();
  for (const [navn, str, skala] of [['ikon2-192', 192, 0.86], ['ikon2-512', 512, 0.86], ['ikon2-maskable-512', 512, 0.72], ['ikon2-apple-180', 180, 0.8]]) {
    const p = await b.newPage({ viewport: { width: str, height: str } });
    await p.setContent(tegning(str, skala));
    await p.screenshot({ path: `public/${navn}.png` });
  }
  await b.close();
})();
