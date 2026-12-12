/* GEN STUDY: Student Hub, CerdasFin and NoteFlow upgrades.
   Static-site safe: public source links + user-owned local records. No fabricated live data. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const rupiah=n=>'Rp'+Math.round(Number(n)||0).toLocaleString('id-ID');
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const panel=(html)=>{const el=document.createElement('div');el.innerHTML=html;return el.firstElementChild};
function addStyles(){if($('genStudyUpgradeCss'))return;const l=document.createElement('link');l.id='genStudyUpgradeCss';l.rel='stylesheet';l.href='upgrade.css';document.head.appendChild(l)}
function addHub(){
 const section=$('page-hub');if(!section||$('officialHub'))return;
 const box=panel(`<div class="card" id="officialHub" style="margin-top:16px">
 <div class="cardhead"><div><h3>Pusat Data & Referensi Pendidikan Resmi</h3><span class="muted" style="font-size:12px">Katalog sumber publik Kemendikdasmen yang dapat ditelusuri dari GEN STUDY.</span></div><span class="pill">Sumber resmi</span></div>
 <p class="module-intro">Gunakan pencarian dan ringkasan topik di Student Hub, lalu akses dokumen publik yang relevan. Dokumen pemerintah tetap ditautkan ke sumber penerbit agar versi, tanggal, dan lisensinya tidak terputus.</p>
 <div class="module-tools"><input id="officialSearch" placeholder="Cari dataset, publikasi, kurikulum, atau layanan..."><select id="officialKind"><option value="all">Semua kategori</option><option value="dataset">Dataset</option><option value="publication">Publikasi</option><option value="curriculum">Kurikulum</option><option value="service">Layanan</option></select></div>
 <div class="module-grid" id="officialCatalog"></div>
 <div class="module-callout"><b>Catatan integrasi data:</b> Portal Data menyediakan dataset statistik, publikasi, dan data induk. Sebagian data induk/API Backbone memiliki ketentuan kerja sama dan pembatasan data pribadi. GEN STUDY hanya mengolah data yang memang tersedia untuk publik dan berizin; data peserta didik atau PTK yang bersifat individual tidak disalin ke aplikasi publik.</div>
 <div class="source-line">Sumber utama: Portal Data Kemendikdasmen · diperiksa 12 Desember 2026. Data statistik dapat diperbarui berkala; selalu tampilkan tanggal rilis dan metadata dataset.</div>
 </div>`);
 section.appendChild(box);
 const items=[
 {kind:'dataset',title:'Dataset Statistik Pendidikan',desc:'Statistik PAUD, SD, SMP, SMA, dan SMK; gunakan filter jenjang dan tahun rilis.',url:'https://data.kemendikdasmen.go.id/',label:'Buka katalog dataset'},
 {kind:'publication',title:'Publikasi Pendidikan & Kebudayaan',desc:'Laporan, kajian, statistik, dan buku publikasi resmi yang dapat diunduh sesuai ketentuan.',url:'https://data.kemendikdasmen.go.id/',label:'Telusuri publikasi'},
 {kind:'dataset',title:'Data Induk Pendidikan',desc:'Referensi satuan pendidikan dan informasi induk yang tersedia untuk publik. Tidak termasuk data pribadi terbatas.',url:'https://data.kemendikdasmen.go.id/',label:'Lihat Portal Data'},
 {kind:'curriculum',title:'Panduan Mata Pelajaran',desc:'Panduan mata pelajaran dan acuan kurikulum dari Kemendikdasmen.',url:'https://kurikulum.kemendikdasmen.go.id/panduan-mapel',label:'Buka panduan'},
 {kind:'curriculum',title:'Capaian Pembelajaran',desc:'Rujukan CP berdasarkan keputusan dan pembaruan resmi. Cocokkan jenjang, fase, dan versi dokumen.',url:'https://kurikulum.kemendikdasmen.go.id/',label:'Lihat kurikulum'},
 {kind:'service',title:'Geoportal Pendidikan',desc:'Peta dan visualisasi spasial indikator pendidikan berdasarkan kelompok dataset.',url:'https://data.kemendikdasmen.go.id/',label:'Buka Geoportal'},
 {kind:'service',title:'Permohonan Data (PPID)',desc:'Jalur resmi untuk meminta data yang belum tersedia terbuka atau memerlukan klarifikasi.',url:'https://data.kemendikdasmen.go.id/',label:'Lihat layanan PPID'},
 {kind:'service',title:'Backbone / Interoperabilitas',desc:'API data pendidikan untuk integrasi antarsistem. Akses lengkap memerlukan prosedur dan kerja sama resmi.',url:'https://layanan.data.kemendikdasmen.go.id/',label:'Pelajari ketentuan API'}
 ];
 const render=()=>{const q=($('officialSearch').value||'').toLowerCase(),k=$('officialKind').value;const filtered=items.filter(x=>(k==='all'||x.kind===k)&&(x.title+' '+x.desc).toLowerCase().includes(q));$('officialCatalog').innerHTML=filtered.map(x=>'<article class="module-card"><span class="pill">'+safe(x.kind)+'</span><h4 style="margin-top:9px">'+safe(x.title)+'</h4><p>'+safe(x.desc)+'</p><a href="'+x.url+'" target="_blank" rel="noopener noreferrer">'+safe(x.label)+' ↗</a></article>').join('')||'<div class="empty">Tidak ada sumber yang cocok.</div>'};
 $('officialSearch').addEventListener('input',render);$('officialKind').addEventListener('change',render);render();
}
function addFinance(){
 const section=$('page-finance');if(!section||$('financeUpgrade'))return;
 const form=$('transactionForm');
 if(form&&!$('txCategory')){const field=panel('<div class="field"><label>Kategori</label><select id="txCategory"><option>Makanan & minuman</option><option>Transportasi</option><option>Pendidikan</option><option>Komunikasi</option><option>Hiburan</option><option>Tabungan</option><option>Uang saku</option><option>Hadiah</option><option>Lainnya</option></select></div>');form.insertBefore(field,form.querySelector('button'))}
 const wrap=panel(`<div class="grid" id="financeUpgrade" style="margin-top:16px">
 <div class="card span-6"><div class="cardhead"><div><h3>Anggaran per kategori</h3><span class="muted" style="font-size:12px">Batas pengeluaran bulanan buatanmu sendiri.</span></div></div>
 <form id="budgetForm"><div class="field"><label>Kategori</label><select id="budgetCategory"><option>Makanan & minuman</option><option>Transportasi</option><option>Pendidikan</option><option>Komunikasi</option><option>Hiburan</option><option>Lainnya</option></select></div><div class="field"><label>Batas anggaran (Rp)</label><input id="budgetAmount" type="number" min="1" required placeholder="Contoh: 300000"></div><button class="btn secondary">Simpan anggaran</button></form><div id="budgetList" style="margin-top:12px"></div></div>
 <div class="card span-6"><div class="cardhead"><div><h3>Asisten keuangan pelajar</h3><span class="muted" style="font-size:12px">Analisis berdasarkan catatan transaksi lokal.</span></div><span class="pill">Otomatis</span></div><div id="financeCoach" class="list"></div><div class="module-warning">Angka di CerdasFin berasal dari transaksi dan anggaran yang kamu masukkan, bukan saldo rekening bank. Belum ada koneksi bank atau sinkronisasi antarperangkat. Jangan masukkan PIN, kata sandi, atau nomor rekening lengkap.</div></div>
 </div>`);
 section.appendChild(wrap);
 let budgets=readSafe('budgets',[]);
 function readSafe(k,d){try{return JSON.parse(localStorage.getItem('genstudy_'+k))??d}catch{return d}}
 function writeSafe(k,v){localStorage.setItem('genstudy_'+k,JSON.stringify(v))}
 function monthKey(d){const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')}
 function renderUpgrade(){
   const current=monthKey(new Date()),monthly=(transactions||[]).filter(t=>monthKey(t.date)===current&&t.type==='expense');
   $('budgetList').innerHTML=budgets.map((b,i)=>{const spent=monthly.filter(t=>(t.category||'Lainnya')===b.category).reduce((s,t)=>s+Number(t.amount||0),0),pct=b.amount?Math.min(100,spent/b.amount*100):0;return '<div class="budget-row"><div><b>'+safe(b.category)+'</b><div class="budget-track"><span style="width:'+pct+'%;background:'+(spent>b.amount?'#c86d4d':'#63836b')+'"></span></div><small class="muted">'+rupiah(spent)+' / '+rupiah(b.amount)+' bulan ini</small></div><button class="btn danger small" data-budget-del="'+i+'">Hapus</button></div>'}).join('')||'<div class="empty">Belum ada anggaran. Tambahkan batas pengeluaran untuk mulai memantau.</div>';
   document.querySelectorAll('[data-budget-del]').forEach(b=>b.onclick=()=>{budgets.splice(+b.dataset.budgetDel,1);writeSafe('budgets',budgets);renderUpgrade()});
   const totalIn=monthly.reduce((s,t)=>s+Number(t.amount||0),0),allIn=(transactions||[]).filter(t=>monthKey(t.date)===current&&t.type==='income').reduce((s,t)=>s+Number(t.amount||0),0);
   const tips=[];
   tips.push('<div class="item"><div><strong>Arus kas bulan ini</strong><small>Pemasukan tercatat '+rupiah(allIn)+' · pengeluaran '+rupiah(totalIn)+'</small></div><span class="pill">'+(allIn-totalIn>=0?'Positif':'Defisit')+'</span></div>');
   if(!transactions.length)tips.push('<div class="item"><div><strong>Mulai dari pencatatan</strong><small>Masukkan uang saku, hadiah, pembelian, dan pengeluaran kecil agar analisis tidak berdasarkan perkiraan.</small></div></div>');
   budgets.forEach(b=>{const spent=monthly.filter(t=>(t.category||'Lainnya')===b.category).reduce((s,t)=>s+Number(t.amount||0),0),remaining=b.amount-spent;tips.push('<div class="item"><div><strong>'+safe(b.category)+'</strong><small>'+(remaining>=0?'Sisa anggaran '+rupiah(remaining):'Melebihi anggaran '+rupiah(-remaining))+'</small></div><span class="pill">'+Math.round(b.amount?spent/b.amount*100:0)+'%</span></div>')});
   if(allIn>0&&totalIn>allIn)tips.push('<div class="module-warning">Pengeluaran bulan ini lebih besar daripada pemasukan tercatat. Tinjau kebutuhan, tunda pembelian yang tidak mendesak, dan diskusikan kebutuhan penting dengan orang tua/wali.</div>');
   else if(allIn>0)tips.push('<div class="module-callout">Pencatatan menunjukkan pemasukan lebih besar dari pengeluaran bulan ini. Tentukan prioritas kebutuhan terlebih dahulu sebelum menetapkan target tabungan.</div>');
   $('financeCoach').innerHTML=tips.join('');
 }
 $('budgetForm').addEventListener('submit',e=>{e.preventDefault();const category=$('budgetCategory').value,amount=Number($('budgetAmount').value);if(!amount||amount<1)return;budgets=budgets.filter(b=>b.category!==category);budgets.push({category,amount});writeSafe('budgets',budgets);e.target.reset();renderUpgrade();});
 const oldRender=window.renderFinance;if(typeof oldRender==='function'&&!oldRender.__upgrade){const fn=function(){oldRender();renderUpgrade()};fn.__upgrade=true;window.renderFinance=fn}
 const txf=$('transactionForm');if(txf){txf.addEventListener('submit',()=>{const sel=$('txCategory');if(sel&&transactions.length){const last=transactions[transactions.length-1];if(last&&!last.category){last.category=sel.value;localStorage.setItem('genstudy_transactions',JSON.stringify(transactions))}}setTimeout(renderUpgrade,0)})}
 renderUpgrade();
}
function addNotes(){
 const section=$('page-notes');if(!section||$('noteUpgrade'))return;
 const head=section.querySelector('.welcome');if(head){const bar=panel('<div class="card" id="noteUpgrade" style="margin-bottom:16px"><div class="between"><div><h3>Ruang kerja NoteFlow</h3><p class="module-intro">Catatan penting dapat disematkan. Ekspor salinan sebagai teks untuk cadangan.</p></div><button class="btn secondary small" id="exportNotes">Ekspor semua</button></div><div class="module-tools"><input id="noteTagFilter" placeholder="Filter berdasarkan kata/tag..."><select id="noteSort"><option value="recent">Terbaru</option><option value="pinned">Disematkan dahulu</option><option value="title">Judul A–Z</option></select></div></div>');head.after(bar)}
 const nf=$('noteForm');if(nf&&!$('noteTags')){const fields=panel('<div class="field"><label>Tag (pisahkan dengan koma)</label><input id="noteTags" placeholder="Contoh: ujian, matematika, prioritas"></div><div class="field"><label>Tanggal pengingat (opsional)</label><input id="noteDue" type="date"></div>');nf.insertBefore(fields,nf.querySelector('input[type="file"]')?.parentElement||nf.querySelector('button'))}
 function decorate(){
  const list=$('noteList');if(!list)return;
  const articles=[...list.querySelectorAll('article.note')];
  articles.forEach(article=>{const title=article.querySelector('h4')?.textContent||'';const item=(notes||[]).find(n=>n.title===title);if(!item)return;article.classList.toggle('note-pinned',!!item.pinned);let actions=article.querySelector('.note-actions');if(!actions){actions=document.createElement('div');actions.className='note-actions';article.appendChild(actions)}actions.innerHTML=(item.tags||[]).map(t=>'<span class="pill">'+safe(t)+'</span>').join(' ')+(item.due?'<span class="pill">Pengingat: '+safe(item.due)+'</span>':'')+'<button type="button" data-pin="'+safe(item.id)+'">'+(item.pinned?'Lepas sematan':'Sematkan')+'</button>';actions.querySelector('button').onclick=()=>{item.pinned=!item.pinned;localStorage.setItem('genstudy_notes',JSON.stringify(notes));renderNotes();decorate()};
  });
 }
 const old=window.renderNotes;if(typeof old==='function'&&!old.__upgrade){const fn=function(){old();decorate();applySort()};fn.__upgrade=true;window.renderNotes=fn}
 function applySort(){const list=$('noteList');if(!list)return;const mode=$('noteSort')?.value||'recent';const nodes=[...list.querySelectorAll('article.note')];nodes.sort((a,b)=>{const ia=(notes||[]).find(n=>n.title===a.querySelector('h4')?.textContent),ib=(notes||[]).find(n=>n.title===b.querySelector('h4')?.textContent);if(mode==='pinned'&&!!ia?.pinned!==!!ib?.pinned)return ia?.pinned?-1:1;if(mode==='title')return (ia?.title||'').localeCompare(ib?.title||'');return new Date(ib?.updated||0)-new Date(ia?.updated||0)});nodes.forEach(n=>list.appendChild(n))}
 $('noteTagFilter')?.addEventListener('input',()=>{const q=$('noteTagFilter').value.toLowerCase();document.querySelectorAll('#noteList article.note').forEach(a=>a.classList.toggle('hidden',!a.textContent.toLowerCase().includes(q)))});
 $('noteSort')?.addEventListener('change',applySort);
 $('exportNotes')?.addEventListener('click',()=>{const text=(notes||[]).map(n=>'# '+n.title+'\nKategori: '+n.category+'\nDiperbarui: '+n.updated+'\n\n'+n.body).join('\n\n---\n\n');const blob=new Blob([text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='GEN-STUDY-NoteFlow.txt';a.click();URL.revokeObjectURL(url)});
 decorate();
}
function start(){addStyles();addHub();addFinance();addNotes();if(typeof window.renderFinance==='function')window.renderFinance();if(typeof window.renderNotes==='function')window.renderNotes()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
