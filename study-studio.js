(()=>{'use strict';
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let previousView=null;
function onView(view){
 if(view!==previousView){window.scrollTo({top:0,behavior:'instant'});previousView=view;}
 document.querySelectorAll('.sb-nav-item').forEach(b=>b.classList.contains('active')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 applyUTBKVisibility();
 window.ArichDashboard?.render(view);
 if(view==='dashboard')renderUTBKSection();
 // Cards are actionable controls: make the existing click paths keyboard reachable.
 document.querySelectorAll('#dash-chapters-overview [onclick],#materi-catalog-grid [onclick]').forEach(el=>{if(el.tagName!=='DIV')return;el.tabIndex=0;el.setAttribute('role','button');el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();el.click();}};});
}
function onChapter(ch,grade){
 document.getElementById('study-chapter-plan')?.remove();document.getElementById('study-recall')?.remove();
 const list=document.getElementById('detail-subtopics-container');if(!list)return;
 const plan=document.createElement('section');plan.id='study-chapter-plan';plan.className='study-panel study-reader-plan';plan.innerHTML=`<span class="study-eyebrow">Cara memakai materi ini</span><h2>Belajar untuk bisa menjelaskan.</h2><ol><li>Pilih satu subtopik dari bab ini.</li><li>Baca konsep dan contoh, lalu jelaskan mengapa langkahnya benar.</li><li>Tutup pembahasan dan coba latihan bab secara mandiri.</li></ol><p class="study-note">Tanda selesai mencatat bacaanmu. Uji pemahaman lewat soal dan pembahasannya.</p>`;list.before(plan);
 const panel=document.createElement('section');panel.id='study-recall';panel.className='study-panel';panel.innerHTML=`<span class="study-eyebrow">Jeda sebelum latihan</span><h2>Apa yang masih kamu ingat?</h2><p>Tanpa melihat contoh, jelaskan satu gagasan dari ${e(ch.title)}. Sebutkan kapan cara atau rumus itu boleh digunakan.</p><label for="study-recall-text">Penjelasanmu dan bagian yang masih membingungkan</label><textarea id="study-recall-text" maxlength="3000" placeholder="Saya memahami … karena … / Saya masih ragu saat …"></textarea><div class="study-actions"><button data-save-recall>Simpan catatan belajar</button></div><div class="study-save-status" role="status"></div><p class="study-note">Catatan pribadi di perangkat ini. Jawaban ini tidak dinilai otomatis. Coba jelaskan lagi besok sebelum membuka materi.</p>`;list.after(panel);
 const key=`arich_recall_${encodeURIComponent(window.currentStudent?.name||'Tamu')}_${grade}_${ch.id}`,input=panel.querySelector('textarea'),status=panel.querySelector('[role=status]');try{input.value=localStorage.getItem(key)||'';}catch{}
 panel.querySelector('button').onclick=()=>{try{localStorage.setItem(key,input.value);status.textContent='Catatan tersimpan di perangkat ini.';}catch{status.textContent='Penyimpanan penuh atau tidak tersedia. Salin catatanmu sebelum meninggalkan halaman.';}};
}
const isClass12=()=>String(window.currentStudent?.grade||'')==='12';
function denied(){
 let notice=document.getElementById('study-utbk-notice');
 if(!notice){notice=document.createElement('div');notice.id='study-utbk-notice';notice.className='study-panel';notice.setAttribute('role','status');document.getElementById('view-dashboard')?.prepend(notice);}
 notice.textContent='Persiapan UTBK tersedia di ruang kelas 12. Materi dan latihan kelasmu tetap bisa dipelajari di sini.';
 return false;
}
function applyUTBKVisibility(){
 const enabled=isClass12();document.body.classList.toggle('study-class12',enabled);
 document.querySelectorAll('[data-utbk-only]').forEach(el=>{el.hidden=!enabled;el.style.setProperty('display',enabled?'':'none',enabled?'':'important');});
 // The PDF picker is shared with school exercises; do not mix UTBK choices into it for other classes.
 document.querySelectorAll('option[value^="pm:"]').forEach(el=>{el.hidden=!enabled;el.disabled=!enabled;});
}
function renderUTBKSection(){
 let section=document.getElementById('study-utbk-section');
 if(!section){section=document.createElement('section');section.id='study-utbk-section';section.className='study-panel study-utbk';section.dataset.utbkOnly='';section.setAttribute('aria-labelledby','study-utbk-title');section.innerHTML=`<span class="study-eyebrow">Ruang persiapan / kelas 12</span><h2 id="study-utbk-title">Selangkah lebih siap menuju kampus.</h2><p>Persiapan UTBK punya ruang tersendiri. Pelajari Penalaran Matematika secara bertahap, lalu pilih paket latihan saat kamu siap.</p><div class="study-actions"><button class="study-primary" data-utbk-learn>Pelajari materi PM →</button><button data-utbk-practice>Lihat paket latihan</button></div><p class="study-note">Materi yang tersedia saat ini: Penalaran Matematika. Paket ini adalah latihan mandiri, bukan soal resmi penyelenggara.</p>`;
 const host=document.getElementById('view-dashboard');const anchor=document.getElementById('study-dashboard-panel');if(anchor)anchor.after(section);else host?.append(section);
 section.querySelector('[data-utbk-learn]').onclick=()=>window.switchView('pm-learning');section.querySelector('[data-utbk-practice]').onclick=()=>window.switchView('pm-catalog');}
 applyUTBKVisibility();
}
function guardPM(fn){return function(...args){if(!isClass12()){window.switchView('dashboard');return denied();}return fn.apply(this,args);};}
function installUTBKGuards(){
 const route=window.switchView;
 if(typeof route==='function')window.switchView=function(view,...args){if(String(view).startsWith('pm-')&&!isClass12()){route.call(this,'dashboard');return denied();}const result=route.call(this,view,...args);applyUTBKVisibility();return result;};
 for(const key of ['startPMExam','openPMPackagePicker','openPMStudyMode','startPMExamFromStudy'])if(typeof window[key]==='function')window[key]=guardPM(window[key]);
 if(window.featuresPMEngine)for(const key of ['startPMExam','startNewPMExam','openPackagePicker','openPMStudyMode','startPMExamFromStudy'])if(typeof window.featuresPMEngine[key]==='function')window.featuresPMEngine[key]=guardPM(window.featuresPMEngine[key]);
 if(window.featuresPMLearning&&typeof window.featuresPMLearning.open==='function')window.featuresPMLearning.open=guardPM(window.featuresPMLearning.open);
 for(const key of ['openChapterDetail','startChapterExam']){const fn=window[key];if(typeof fn==='function')window[key]=function(id,...args){if(/utbk|snbt/i.test(String(id))){if(!isClass12()){window.switchView('dashboard');return denied();}return window.switchView('pm-catalog');}return fn.call(this,id,...args);};}
 // Download pickers may be created lazily after initial navigation.
 document.addEventListener('click',()=>queueMicrotask(applyUTBKVisibility));
}
window.ArichStudio={onView,onChapter,isClass12,refreshUTBK:renderUTBKSection};installUTBKGuards();onView(window.currentView||'dashboard');
})();
