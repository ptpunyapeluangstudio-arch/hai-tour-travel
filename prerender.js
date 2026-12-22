// Menanam isi halaman ke index.html supaya terbaca tanpa JavaScript (untuk SEO dan kecepatan).
// Jalankan setelah mengubah data paket atau kendaraan: node prerender.js (butuh Playwright)
const {chromium}=require('playwright'),fs=require('fs'),F=__dirname+'/index.html';
const IDS=['serv','dest','style','ptabs','pinfo','pk','pmore','rtabs','fleet','inc','grp','lok','airok','musim','ok','steps','faq','fd'];
(async()=>{const b=await chromium.launch();let s=fs.readFileSync(F,'utf8');
// kosongkan hasil lama
const cut=(s,id)=>{const m=s.match(new RegExp(`<(\\w+)[^>]*\\sid="${id}"[^>]*>`)),a=m.index+m[0].length,re=new RegExp(`<(/?)${m[1]}\\b`,'g');re.lastIndex=a;let d=1,x;while(x=re.exec(s)){d+=x[1]?-1:1;if(!d)return[a,x.index]}};
for(const i of IDS){const[a,z]=cut(s,i);s=s.slice(0,a)+s.slice(z)}
const T=__dirname+'/.tmp.html';fs.writeFileSync(T,s);const p=await b.newPage({viewport:{width:1366,height:800}});p.on('pageerror',e=>{throw e});
await p.goto('file://'+T);const h=await p.evaluate(I=>I.map(i=>document.getElementById(i).innerHTML),IDS);fs.unlinkSync(T);
IDS.forEach((i,k)=>{const[a]=cut(s,i);s=s.slice(0,a)+h[k]+s.slice(a)});fs.writeFileSync(F,s);await b.close();console.log('selesai',s.length)})()
