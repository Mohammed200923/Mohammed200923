const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123}});
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'});
await p.evaluate(async()=>{await Promise.all(['700 10px "Space Grotesk"','400 10px "IBM Plex Sans"','600 10px "IBM Plex Sans"','italic 400 10px "IBM Plex Sans"'].map(f=>document.fonts.load(f)));await document.fonts.ready;});
const r=await p.evaluate(()=>{const cta=document.querySelector('.cta').getBoundingClientRect();const w=document.querySelector('.wrap').getBoundingClientRect();return {wrapBottom:Math.round(w.bottom),ctaTop:Math.round(cta.top),bodyScroll:document.body.scrollHeight}});
console.log(JSON.stringify(r));
await p.pdf({path:process.argv[3],width:'210mm',height:'297mm',printBackground:true});
await p.screenshot({path:process.argv[3].replace('.pdf','.png')});await b.close();})();
