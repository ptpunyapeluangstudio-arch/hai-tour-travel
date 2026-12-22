// Interaksi website: menu, filter paket, kalkulator sewa, dan pesan WhatsApp
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const WA=document.body.dataset.wa,NAMA=document.body.dataset.nama,rp=n=>'Rp '+n.toLocaleString('id-ID'),ic=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`;
const simpan=v=>{try{if(v)sessionStorage.setItem('suka',JSON.stringify(v));return JSON.parse(sessionStorage.getItem('suka')||'[]')}catch{return v||[]}};
// Menu
const nv=$('#nv'),mb=$('#mb'),hd=$('header'),solid=()=>hd.classList.toggle('solid',scrollY>120||nv.classList.contains('show')),dd=$$('.dd>button');
mb.onclick=()=>{mb.setAttribute('aria-expanded',nv.classList.toggle('show'));solid()};
dd.forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.ariaExpanded!='true'));
document.addEventListener('click',e=>dd.forEach(b=>b.parentNode.contains(e.target)||b.setAttribute('aria-expanded',false)));
document.addEventListener('keydown',e=>{if(e.key=='Escape')dd.forEach(b=>{if(b.ariaExpanded=='true'){b.setAttribute('aria-expanded',false);b.focus()}})});
addEventListener('scroll',solid,{passive:true});solid();
// Pesan WhatsApp
const d=$('#dlg');
const kirim=t=>{d.innerHTML=`<button id="x" aria-label="Tutup">${ic('cl')}</button><div class="in"><h2 id="dt" style="font-size:28px;padding-right:44px">Pesan siap dikirim</h2><pre></pre><a class="btn" target="_blank" rel="noopener">Buka WhatsApp${ic('ar')}</a></div>`;$('pre',d).textContent=t;$('a',d).href=`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;d.showModal()};
d.addEventListener('click',e=>{if(e.target==d||e.target.closest('#x'))d.close()});
const isi=e=>e.type=='date'?e.value.split('-').reverse().join('/'):e.value.trim();
$$('input[type=date]').forEach(e=>{const t=new Date();t.setMinutes(t.getMinutes()-t.getTimezoneOffset());e.min=t.toISOString().slice(0,10)});
$$('form[data-pesan]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
 const b=$$('[name]',f).filter(x=>x.type!='checkbox'&&!x.closest('[hidden]')&&isi(x)).map(x=>`${x.name}: ${isi(x)}${x.dataset.satuan||''}`),s=simpan();
 if(f.dataset.suka!=null&&s.length)b.push('Destinasi disukai: '+s.join(', '));
 if(f.hitung)b.push(...f.hitung().baris);
 kirim(`Halo ${NAMA}, ${f.dataset.pesan}\n${b.join('\n')}`)}));
// Isi otomatis dari tautan ?minat=
const q=new URLSearchParams(location.search).get('minat'),mi=$('select[name=Minat]');if(q&&mi&&[...mi.options].some(o=>o.value==q))mi.value=q;
// Harga paket x jumlah peserta
$$('form[data-harga]').forEach(f=>{const j=$('input[type=number]',f);f.hitung=()=>{const n=Math.max(1,Math.floor(+j.value)||1),t=rp(n*f.dataset.harga);$('.jml b',f).textContent=t;return{baris:['Estimasi: '+t]}};f.addEventListener('input',f.hitung);f.hitung()});
// Filter paket
const pk=$('#pk[data-filter]');
if(pk){const T=$$('#ptabs button'),pilih=c=>{T.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==c));$$('article',pk).forEach(a=>a.hidden=c!='Semua'&&!a.dataset.j.split(' ').includes(c));$('#pinfo').textContent=T.find(b=>b.dataset.c==c).dataset.t},
 h=()=>{const b=T.find(b=>b.dataset.c.toLowerCase()==location.hash.slice(1));pilih(b?b.dataset.c:'Semua');if(b)$('#daftar').scrollIntoView()};
 T.forEach(b=>b.onclick=()=>{pilih(b.dataset.c);history.replaceState(null,'',b.dataset.c=='Semua'?location.pathname:'#'+b.dataset.c.toLowerCase())});addEventListener('hashchange',h);h()}
// Destinasi disukai
const sv=$('#sv');
if(sv){const l=()=>{const s=simpan();$$('.lv').forEach(b=>b.setAttribute('aria-pressed',s.includes(b.dataset.l)));sv.innerHTML=(s.length?`Minta penawaran ${s.length} destinasi tersimpan`:'Tanya semua destinasi')+ic('ar')};
 $$('.lv').forEach(b=>b.onclick=()=>{const s=simpan();simpan(s.includes(b.dataset.l)?s.filter(x=>x!=b.dataset.l):[...s,b.dataset.l]);l()});l()}
// Kalkulator sewa
$$('.sewa').forEach(w=>{const f=$('form',w),x=n=>$(`[data-k=${n}]`,f),H=f.dataset,U=x('unit');let s;
 const opsi=()=>$$(`.fleet[data-s=${s}] button`,w);
 f.hitung=()=>{const b=opsi()[U.selectedIndex],n=Math.max(1,Math.min(30,Math.floor(+x('hari').value)||1)),a=x('antar').checked,dr=s=='driver',sh=dr&&x('durasi').value=='18',lk=dr&&x('area').value=='luar',h=+b.dataset.h+(sh?+H.seharian:0)+(lk?+H.luar:0),t=h*n+(a?+H.antar:0),pakai=`${sh?'Seharian (18 jam)':'12 jam'}, ${lk?'luar':'dalam'} kota`;
  $('.tot b',f).textContent=rp(t);$('.tot p',f).textContent=`${b.dataset.n}, ${dr?`${sh?'seharian':'12 jam'} ${lk?'luar':'dalam'} kota, `:''}${rp(h)} x ${n} hari${a?' + antar jemput '+rp(+H.antar):''}`;
  opsi().forEach(o=>o.setAttribute('aria-pressed',o==b));
  return{baris:['Layanan: '+$(`.fleet[data-s=${s}]`,w).dataset.nama,'Unit: '+b.dataset.n,...(dr?['Pemakaian: '+pakai]:[]),`Lama: ${n} hari`,...(a?['Antar jemput di bandara: ya']:[]),'Estimasi: '+rp(t),'Apakah tersedia?']}};
 const ganti=v=>{const lama=U.value;s=v;$$('[data-s]',w).forEach(e=>e.hidden=e.dataset.s!=s);$$('[data-r]',w).forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==s));U.innerHTML=opsi().map(b=>`<option>${b.dataset.n}</option>`).join('');if(opsi().some(b=>b.dataset.n==lama))U.value=lama;$('.syr',f).textContent=$(`.fleet[data-s=${s}]`,w).dataset.syarat;f.hitung()};
 $$('[data-r]',w).forEach(b=>b.onclick=()=>ganti(b.dataset.r));
 $$('.fleet button',w).forEach(b=>b.onclick=()=>{U.selectedIndex=opsi().indexOf(b);f.hitung();if(innerWidth<=1120)f.scrollIntoView()});
 f.addEventListener('input',f.hitung);
 const h=location.hash.slice(1);ganti($(`.fleet[data-s="${CSS.escape(h)}"]`,w)?h:w.dataset.awal)});
}
