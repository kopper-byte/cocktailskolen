// Prøver tilgængelighed (axe-core), dobbelt skrift, smal og vandret skærm samt blokeret lager.
// Brug: node scripts/tjek-tilgang.cjs <mappe til skærmbilleder> <kopi.json fra tjek-data> <sti til axe.min.js>
const http=require('http'),fs=require('fs');const {chromium}=require('playwright');const [,,UD,KOPI,AXE]=process.argv;const axe=fs.readFileSync(AXE,'utf8');let fejl=0;
const T={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',webmanifest:'application/manifest+json',woff2:'font/woff2',txt:'text/plain'};
const U='http://localhost:4195/';
http.createServer((q,s)=>{const f='dist'+(q.url.split('?')[0]==='/'?'/index.html':q.url.split('?')[0]);if(!fs.existsSync(f))return s.writeHead(404).end();s.writeHead(200,{'Content-Type':T[f.split('.').pop()]}).end(fs.readFileSync(f))}).listen(4195,async()=>{
const b=await chromium.launch();
const ruter=['skole','skole/1.1','skole/4.2','skole/proeve/3','opskrifter','opskrifter/whiskey-sour','opskrifter/margarita?v=alkoholfri','opskrifter/mojito/lav?n=2','barskab','barskab/indkoeb','barskab/start','barskab/plan','barskab/mette','smag','shots','kander','vaerktoej','vaerktoej/ret','vaerktoej/beregner','vaerktoej/ordbog','vaerktoej/kopi','logbog','logbog/ny','claude/spoerg','claude/hent','egen/ny?af=daiquiri','findesikke'];
async function ny(o){const c=await b.newContext({serviceWorkers:'block',...o});const p=await c.newPage();p.setDefaultTimeout(6000);
 await p.goto(U+'#/vaerktoej');await p.waitForTimeout(150);await require('./lager.cjs').skriv(p,JSON.parse(require('fs').readFileSync(KOPI,'utf8')));return p}
const gaa=async(p,h)=>{await p.goto(U+'#/'+h);await p.waitForTimeout(90)};
async function tilg(tema){const p=await ny({viewport:{width:360,height:780},colorScheme:tema});const fund={};
 for(const h of ruter){await gaa(p,h);await p.evaluate(axe);if(h==='barskab'){await p.getByRole('button',{name:'Mangler',exact:true}).first().click();await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true))}const r=await p.evaluate(()=>axe.run(document,{resultTypes:['violations']}));
  for(const v of r.violations){(fund[v.id+' ('+v.impact+')']??=[]).push(h+': '+v.nodes.slice(0,2).map(n=>n.target.join(' ')+' '+(n.any[0]?.message??'').slice(0,110)).join(' | '))}}
 if(Object.keys(fund).length)fejl++;
 console.log('AXE',tema,JSON.stringify(fund,(k,v)=>Array.isArray(v)?v.slice(0,4).concat(v.length>4?['+'+(v.length-4)]:[]):v,1))}
async function bred(navn,o,css){const p=await ny(o);const f=[];for(const h of ruter){await gaa(p,h);if(css)await p.addStyleTag({content:css});await p.waitForTimeout(30);
  const r=await p.evaluate(()=>{const w=document.documentElement.clientWidth;return{o:document.documentElement.scrollWidth-w,k:[...document.querySelectorAll('main *,nav *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+1&&!e.closest('.kun-laeser')&&!e.ownerSVGElement}).slice(0,3).map(e=>e.tagName+'.'+e.className+':'+(e.textContent||'').slice(0,25))}});
  if(r.o>0||r.k.length)f.push([h,r.o,...r.k]);if(['skole','barskab','opskrifter/mojito/lav?n=2','vaerktoej/beregner'].includes(h))await p.screenshot({path:`${UD}/${navn}_${h.replace(/\W/g,'_')}.png`})}
 if(f.length)fejl++;
 console.log('BREDDE',navn,JSON.stringify(f))}
async function lager(){const c=await b.newContext({serviceWorkers:'block'});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(String(x)));
 await p.addInitScript(()=>{IDBFactory.prototype.open=()=>{throw new DOMException('nej','SecurityError')}});await p.goto(U);await p.waitForTimeout(400);
 console.log('UDEN LAGER',(await p.locator('body').innerText()).slice(0,160).replace(/\n/g,' '),e)}
async function fokus(){const p=await ny({viewport:{width:360,height:780}});await gaa(p,'skole');await p.getByText('1.1 Udstyr').click();await p.waitForTimeout(100);
 console.log('FOKUS',await p.evaluate(()=>document.activeElement.tagName+' titel='+document.title))}
await Promise.all([tilg('light'),tilg('dark'),bred('stor',{viewport:{width:360,height:780}},'html{font-size:200%!important}'),bred('smal',{viewport:{width:320,height:640}}),bred('vandret',{viewport:{width:780,height:360}}),lager(),fokus()]);
await b.close();console.log(fejl?fejl+' fejl':'alt ok');process.exit(fejl?1:0)});
process.on('unhandledRejection',e=>{console.error(String(e).slice(0,500));process.exit(1)});
