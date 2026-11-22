const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1123,height:794}});
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'});await p.evaluate(async()=>{await Promise.all(['700 10px "Space Grotesk"','400 10px "IBM Plex Sans"','600 10px "IBM Plex Sans"','italic 400 10px "IBM Plex Sans"'].map(f=>document.fonts.load(f)));await document.fonts.ready;});
const ov=await p.evaluate(()=>[...document.querySelectorAll('.panel')].map((e,i)=>({i,over:e.scrollHeight-e.clientHeight})).filter(x=>x.over>1));
console.log('overflow:',JSON.stringify(ov),'fonts:',await p.evaluate(()=>document.fonts.check('10px "Space Grotesk"')));
await p.pdf({path:process.argv[3],width:'297mm',height:'210mm',printBackground:true});
for(const [i,y] of [[1,0],[2,794]]){await p.screenshot({path:process.argv[3].replace('.pdf',`_p${i}.png`),clip:{x:0,y,width:1123,height:794},fullPage:true});}
await b.close();})();
