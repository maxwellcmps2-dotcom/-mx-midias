// uso: node rpng.js video.html pasta ini fim  (PNG transparente por quadro, 30 fps)
const { chromium } = require('playwright');const path=require('path'),fs=require('fs');
(async()=>{const [html,out,a,b]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1080,height:1920}});
await pg.goto('file://'+path.resolve(html));await pg.evaluate(()=>document.fonts.ready);
for(let i=Number(a);i<Number(b);i++){await pg.evaluate(t=>setT(t),i/30);await pg.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await br.close();})();
