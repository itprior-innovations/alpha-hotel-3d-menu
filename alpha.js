/* Menu book engine. Mobile first. No framework. See README for the renderer plugin contract. */
(()=>{
const REN={};let teardown=null,gen=0;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isNum=n=>typeof n=='number'&&isFinite(n);
const safeUrl=u=>typeof u=='string'&&u&&!/^\s*(javascript|vbscript):/i.test(u)&&(!/^\s*data:/i.test(u)||/^\s*data:image\/(webp|png|jpeg|gif);base64,[a-z0-9+\/=\s]+$/i.test(u))?u:'';
const st={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const getJSON=async u=>{try{const r=await fetch(u);return r.ok?await r.json():null}catch(e){return null}};
const getTxt=async u=>{try{const r=await fetch(u);return r.ok?await r.text():''}catch(e){return ''}};
const ic={heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6C19 16.5 12 21 12 21z"/></svg>',globe:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',l:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',skew:'<svg viewBox="0 0 24 24"><path d="M3 21l3.5-3.5M18 6l3-3"/><rect x="7" y="13" width="5" height="4" rx="1.6" transform="rotate(-45 9.5 15)"/><rect x="11" y="9" width="5" height="4" rx="1.6" transform="rotate(-45 13.5 11)"/><rect x="15" y="5" width="5" height="4" rx="1.6" transform="rotate(-45 17.5 7)"/></svg>',pot:'<svg viewBox="0 0 24 24"><path d="M4 11h16c0 4.6-3.4 8-8 8s-8-3.4-8-8z"/><path d="M2.5 11h19"/><path d="M9.5 7.5c0-1.4 1.2-1.4 1.2-2.8M13.5 7.5c0-1.4 1.2-1.4 1.2-2.8"/></svg>',bowl:'<svg viewBox="0 0 24 24"><path d="M4 15h16c0 3.2-3.4 5.5-8 5.5S4 18.2 4 15z"/><circle cx="8.4" cy="12.6" r="2.1"/><circle cx="15.6" cy="12.6" r="2.1"/><circle cx="12" cy="10.4" r="2.1"/></svg>',glass:'<svg viewBox="0 0 24 24"><path d="M6.5 4h11l-1.3 16.2a1.2 1.2 0 0 1-1.2 1.1H9a1.2 1.2 0 0 1-1.2-1.1z"/><path d="M7.3 10h9.4"/><path d="M13.6 10l2.8-6.4"/></svg>'};
const COURSE={starters:'starters',biryani:'main',rice:'main',dessert:'desserts',drink:'drinks'};
const SOON={en:'Coming soon',te:'త్వరలో వస్తుంది',hi:'जल्द आ रहा है'};const cOf=i=>COURSE[i.cat]||'main';

async function mount(root,opts){
 root=root||document.body;unmount();opts=opts||{};const my=++gen;
 const $=s=>root.querySelector(s),on=[];
 const listen=(t,e,f)=>{t.addEventListener(e,f);on.push(()=>t.removeEventListener(e,f))};
 const [M0,U1,U2]=await Promise.all([getJSON(window.MENU_URL||'56-menu.json'),getJSON('51-ui.json'),getJSON('ui2.json')]);
 if(my!==gen)return;
 if(!M0||!Array.isArray(M0.items)){root.innerHTML='<div style="padding:40px;text-align:center;font:16px sans-serif;color:#c7b08f">Menu unavailable. Please try again.</div>';return}
 const M=Object.assign({currency:''},M0);M.items=M0.items.filter(i=>i&&typeof i=='object'&&i.n&&typeof i.n=='object');
 const UI={};const ks=new Set([...Object.keys(U1||{}),...Object.keys(U2||{}),'en']);ks.forEach(k=>UI[k]=Object.assign({},(U1||{})[k],(U2||{})[k]));
 const P=new URLSearchParams(location.search),RTL=['ar','he','fa','ur'];
 let L=P.get('lang')||st.get('lang','')||(navigator.language||'en').slice(0,2);if(!UI[L])L='en';
 const arT=()=>({en:'View on your table',te:'మీ టేబుల్‌పై చూడండి',hi:'अपनी मेज़ पर देखें'})[L]||'View on your table';const tr=k=>(UI[L]&&UI[L][k])||(UI.en&&UI.en[k])||k,t=k=>esc(tr(k));
 const pp=()=>{const m=tr('pricepend');return m==='pricepend'?'Price pending':m};
 const nm=i=>esc(i.n[L]||i.n.en||''),ds=i=>esc((i.d&&(i.d[L]||i.d.en))||''),money=n=>isNum(n)?esc(M.currency)+n.toLocaleString('en-IN'):''; const rn=i=>String((i.n&&(i.n[L]||i.n.en))||'');
 const vgs=i=>i.veg===1||i.veg===0||i.veg===true||i.veg===false?`<span class="vg ${i.veg?'':'nv'}"></span>`:'';
 const A=window.A||{};let FISH='',GLBURL='';
 const f=window.FISH_FILE?await getTxt(window.FISH_FILE):'';
 if(f&&/^[A-Za-z0-9+\/=\s]+$/.test(f))FISH='data:image/webp;base64,'+f.trim();
 window.__glb=async()=>{if(GLBURL)return GLBURL;try{const gp=await Promise.all((window.GLB_PARTS||[]).map(getTxt));const b=gp.join('').replace(/\s/g,'');if(b){const x=atob(b),u=new Uint8Array(x.length);for(let i=0;i<x.length;i++)u[i]=x.charCodeAt(i);GLBURL=URL.createObjectURL(new Blob([u],{type:'model/gltf-binary'}))}}catch(e){}return GLBURL};
 if(my!==gen)return;
 const PH='data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2096%2096%27%3E%3Ccircle%20cx%3D%2748%27%20cy%3D%2748%27%20r%3D%2746%27%20fill%3D%27%233a2313%27/%3E%3Cellipse%20cx%3D%2748%27%20cy%3D%2760%27%20rx%3D%2730%27%20ry%3D%279%27%20fill%3D%27%23f3e4c8%27/%3E%3Cpath%20d%3D%27M22%2058q4-22%2026-22t26%2022z%27%20fill%3D%27%23e8d3ab%27/%3E%3Ccircle%20cx%3D%2748%27%20cy%3D%2734%27%20r%3D%273.4%27%20fill%3D%27%23c8a468%27/%3E%3Cellipse%20cx%3D%2748%27%20cy%3D%2764%27%20rx%3D%2734%27%20ry%3D%275%27%20fill%3D%27%23c8a46866%27/%3E%3C/svg%3E';
const IMG=i=>esc(safeUrl((window.OV||{})[i.id]||A[i.img]||i.imgUrl)||(i.img?FISH:'')||PH);
 const SP=window.SPMAP||{};
 const SPI=(i,cls)=>{const m=(window.OV&&window.OV[i.id])?null:SP[i.id];if(!m)return'';const px=(m[1]/2700*100).toFixed(2),py=(m[2]/1200*100).toFixed(2);return `<div class="spi ${cls}" data-sp="${m[0]}" role="img" aria-label="${nm(i).replace(/<[^>]*>/g,'')}" style="background-position:${px}% ${py}%"></div>`};
 const PIC=(i,cls)=>SPI(i,cls)||(IMG(i)?`<img class="${cls}" src="${IMG(i)}" alt="" loading="lazy">`:'');
 let _spb=null;const spSrc=n=>{if(!_spb){if(((window.SPCH||[]).filter(Boolean).length)<14)return '';_spb=[];const all=(window.SPCH||[]).join('');let off=0;[939644,783592,874180,701788].forEach(L=>{_spb.push('data:image/webp;base64,'+all.substr(off,L));off+=L})}return _spb[n]};
 const lazify=()=>{const vt=-500,vb=innerHeight+500;document.querySelectorAll('.spi:not(.spon)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<vb&&r.bottom>vt){const u=spSrc(+el.dataset.sp);if(!u)return;el.classList.add('spon');el.style.backgroundImage=`url("${u}")`}})};
 const hasR=i=>!!(i.renderer&&REN[i.renderer]);
 const hasMV=i=>!!i.glb&&!!GLBURL&&!!(window.customElements&&(window.USE_MV||customElements.get('model-viewer')));
 const P3=i=>!!(window.P3D&&window.P3D.ids.indexOf(i.id)>=0&&window.customElements);let P3U='';const p3url=()=>{if(!P3U){const x=atob(window.P3D.glb),u=new Uint8Array(x.length);for(let k=0;k<x.length;k++)u[k]=x.charCodeAt(k);P3U=URL.createObjectURL(new Blob([u],{type:'model/gltf-binary'}))}return P3U};const p3tex=id=>new Promise(r=>{window.P3T=window.P3T||{};if(window.P3T[id])return r(window.P3T[id]);const e=document.createElement('script');e.src='p3d/'+id+'.js?v=1';e.onload=e.onerror=()=>r(window.P3T[id]||'');document.head.appendChild(e)});
const has3d=i=>hasR(i)||hasMV(i)||P3(i);
 let PK=[];try{localStorage.removeItem('pk');localStorage.removeItem('qty')}catch(e){}
 let QT={}
 const courses=['starters','main','desserts','drinks'].filter(c=>M.allCourses===false?M.items.some(i=>cOf(i)==c):true);
 let cf=courses[0],vf='nv',pg=0,det=-1,inst=null,dir=0;let q='';
 const isPk=i=>PK.includes(i.id),savePk=()=>{};
 const vis=()=>M.items.map((i,x)=>x).filter(x=>(q||cOf(M.items[x])==cf)&&(vf=='all'||(M.items[x].veg!=null&&(vf=='veg')==!!M.items[x].veg))&&(!q||(((M.items[x].n&&M.items[x].n.en)||'')+' '+((M.items[x].d&&M.items[x].d.en)||'')).toLowerCase().includes(q)));
 const cols=()=>innerWidth>=900?2:1,ps=()=>innerHeight<700?3:4;
 const E=h=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};
 root.innerHTML=`<div id="app"><div class="topbar"><header><div class="mark"><b id="wm"></b><i id="spec"></i></div><div class="hr"><button class="ib" id="bp" aria-label="picks">${ic.heart}<em id="pc"></em></button><button class="ib" id="sb" aria-label="Search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg></button><button class="ib lp" id="bl">${ic.globe}<span id="lc"></span></button></div></header><nav id="flt"></nav><div class="sbar" hidden><input id="sq" type="search" placeholder="Search dishes" aria-label="Search dishes" autocomplete="off"><button class="sx" id="sx" hidden aria-label="Clear search">✕</button></div></div><div class="hero"><video class="hv" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video><div class="hov"><b id="hovt"></b></div></div><main id="book"></main></div><div class="sheet" id="sheet" hidden></div><div id="det" hidden></div>`;
 const app=$('#app');
 const setHero=()=>{const ht=$("#hovt");if(ht)ht.textContent=tr("h"+cf);const hv=root.querySelector('.hv');if(!hv)return;const rm=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData);const v=rm?null:((window.TABV||{})[cf]||window.STEAM_V);if(!v){hv.remove();return}if(window.STEAM_P&&!hv.poster)hv.poster=window.STEAM_P;if(hv.dataset.v!=v){hv.dataset.v=v;hv.src=v;const pr=hv.play();if(pr&&pr.catch)pr.catch(()=>{})}};
 setHero();
function head(){document.documentElement.lang=L;document.documentElement.dir=RTL.includes(L)?'rtl':'ltr';$('#wm').textContent=(M.brand||M.name||'').toUpperCase();const tg=M.tagline;$('#spec').textContent=tg?(tg[L]||tg.en||''):tr('spec');$('#lc').textContent=(UI[L]&&UI[L].l)||L;$('#bl').onclick=langPick;$('#bp').onclick=picks;const e=$('#pc');e.textContent=PK.length||'';$('#bp').classList.toggle('on',!!PK.length)}
 function flt(){const f=$('#flt');const sl0=(f.querySelector('.tabs')||{}).scrollLeft||0;f.innerHTML=`<div class="strip"><div class="tabs">${courses.map(c=>`<button data-c="${c}" class="${c==cf?'on':''}">`+({starters:ic.skew,main:ic.pot,desserts:ic.bowl,drinks:ic.glass}[c]||'')+`${t(c)}</button>`).join('')}</div><div class="diet" ${(()=>{const vs=M.items.filter(i=>cOf(i)==cf).map(i=>i.veg);return vs.length>1&&vs.some(v=>v!=vs[0])?'':'hidden'})()}>${[['veg','veg'],['nv','nonveg']].map(([k,l])=>`<button data-v="${k}" class="${k==vf?'on':''}">${k=='all'?'':`<span class="vg ${k=='nv'?'nv':''}"></span>`}${t(l)}</button>`).join('')}</div></div>`;
  const tbs=f.querySelector('.tabs');if(tbs){tbs.scrollLeft=sl0;const on=f.querySelector('.tabs button.on');if(on){const tb=tbs.getBoundingClientRect(),rc=on.getBoundingClientRect();if(rc.left<tb.left-2||rc.right>tb.right+2)tbs.scrollLeft+=Math.round(rc.left-tb.left-(tb.width-rc.width)/2)}}
  setHero();f.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cf=b.dataset.c;const vs=M.items.filter(i=>cOf(i)==cf).map(i=>i.veg);if(!(vs.length>1&&vs.some(v=>v!=vs[0])))vf='all';else if(vf=='all')vf='nv';pg=0;dir=0;render()});f.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{vf=b.dataset.v;pg=0;dir=0;render()})}
 function row(x){const i=M.items[x];return `<div class="dish" data-x="${x}" tabindex="0" role="button" aria-label="${nm(i).replace(/<[^>]*>/g,'')}">${PIC(i,'dimg')||'<span class="noimg"></span>'}<div class="dt"><b>${vgs(i)}${nm(i)}${has3d(i)?'<span class="t3">3D</span>':''}</b><small>${ds(i)}</small><em>${money(i.price)}</em></div><button class="hb ${isPk(i)?'on':''}" data-h="${x}" aria-label="${t('pick')}">${ic.heart}</button></div>`}
 function book(){const v=vis(),c=cols();let n=ps(),per=n*c,sc=false;if(v.length>per){sc=true;per=v.length;n=Math.ceil(v.length/c)}const pages=Math.max(1,Math.ceil(v.length/per));if(pg>=pages)pg=pages-1;if(pg<0)pg=0;
  const sl=v.slice(pg*per,pg*per+per),b=$('#book');
  const pageHtml=(arr,first)=>`<section class="page">${first?`<h1>${q?'Search results':t(cf)}</h1>`:'<h1>&nbsp;</h1>'}${arr.map(row).join('')}</section>`;
  b.innerHTML=v.length?`<div class="paper ${sc?'sc ':''}${dir>0?'tn':dir<0?'tp':''}">${c==2?pageHtml(sl.slice(0,n),1)+pageHtml(sl.slice(n),0):pageHtml(sl,1)}</div><div class="pgn ${pages<2?'one':''}"><button class="ib" id="pp" ${pg==0?'disabled':''} aria-label="prev">${ic.l}</button><span>${pg+1} / ${pages}</span><button class="ib" id="pn" ${pg>=pages-1?'disabled':''} aria-label="next">${ic.r}</button></div>`:`<div class="emp">${M.items.some(i=>cOf(i)==cf)?t('none'):'<b>'+esc(SOON[L]||SOON.en)+'</b>'}</div>`;
  const turn=d=>{const np=pg+d;if(np<0||np>=pages)return;pg=np;dir=d;book()};
  const pp=$('#pp'),pn=$('#pn');if(pp){const rt=RTL.includes(L);pp.onclick=()=>turn(-1);pn.onclick=()=>turn(1);let sx=null;const ppr=b.querySelector('.paper');ppr.ontouchstart=e=>sx=e.touches[0].clientX;ppr.ontouchend=e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>60)turn((d<0?1:-1)*(rt?-1:1))}}
  b.querySelectorAll('.dish').forEach(r=>{r.onkeydown=e=>{if((e.key=='Enter'||e.key==' ')&&e.target==r){e.preventDefault();openDet(+r.dataset.x)}};r.onclick=e=>{const h=e.target.closest('[data-h]');if(h){e.stopPropagation();tog(M.items[+h.dataset.h],h);return}openDet(+r.dataset.x)}})}
 function sync(){const e=$('#pc');if(e){e.textContent=PK.length||'';$('#bp').classList.toggle('on',!!PK.length)}root.querySelectorAll('.hb').forEach(b=>{const it=M.items[+b.dataset.h];b.classList.toggle('on',!!it&&isPk(it))});const pk=$('#pk');if(pk&&det>=0){const it=M.items[det];pk.classList.toggle('on',isPk(it));const sp=pk.querySelector('span');if(sp)sp.textContent=tr(isPk(it)?'picked':'pick')}}
 let _tt=null;function toast(m){const ap=$('#app');if(!ap)return;let el=ap.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');ap.append(el)}el.textContent=m;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(_tt);_tt=setTimeout(()=>el.classList.remove('show'),1500)}
 function fadeHeart(el){if(!el||!el.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;try{el.animate([{opacity:.3},{opacity:1}],{duration:380,easing:'ease-out'})}catch(e){}}
 function shake(){const p=$('#pc');if(!p||!p.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;try{p.animate([{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(-2px)'},{transform:'translateX(2px)'},{transform:'translateX(0)'}],{duration:340,easing:'ease-out'})}catch(e){}}
 function fly(from){try{const to=$('#bp');if(!from||!to||matchMedia('(prefers-reduced-motion:reduce)').matches||!from.animate){shake();return}const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();const g=document.createElement('div');g.className='fly';g.innerHTML=ic.heart;g.style.cssText='left:'+(a.left+a.width/2-14)+'px;top:'+(a.top+a.height/2-14)+'px';document.body.append(g);const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;const an=g.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(.4)',opacity:.95}],{duration:480,easing:'cubic-bezier(.4,0,.3,1)'});an.onfinish=()=>{g.remove();shake()};an.oncancel=()=>g.remove()}catch(e){shake()}}
 function tog(i,src){const add=!isPk(i);PK=add?[...PK,i.id]:PK.filter(x=>x!=i.id);savePk();sync();toast(tr(add?'saved':'removed'));if(add)fly(src)}
 async function shareData(data,fb){const txt=fb||data.text||data.url||location.href;let ok=false;if(navigator.share){try{await navigator.share(data);ok=true}catch(e){if(e&&e.name==='AbortError')return}}if(!ok){try{await navigator.clipboard.writeText(txt);toast(tr('copied'))}catch(e){const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.append(ta);ta.select();try{document.execCommand('copy');toast(tr('copied'))}catch(_){}ta.remove()}}}
 const shareDish=i=>{const url=location.origin+location.pathname+'?open='+i.id;shareData({title:rn(i),text:rn(i)+(isNum(i.price)?' - '+(M.currency||'')+i.price:''),url},url)};
 function srch(){const sq=$('#sq'),sx=$('#sx'),sb=$('#sb'),bar=document.querySelector('.sbar');if(!sq)return;sq.value=q;sx.hidden=!q;sq.oninput=()=>{q=sq.value.trim().toLowerCase();pg=0;sx.hidden=!q;book()};sx.onclick=()=>{q='';sq.value='';sx.hidden=true;bar.hidden=true;pg=0;book()};if(sb)sb.onclick=()=>{bar.hidden=!bar.hidden;if(!bar.hidden)sq.focus()}}
function render(){head();flt();srch();book();lazify()}
 let _ly=0;document.addEventListener('scroll',e=>{const p=e.target&&e.target.closest?e.target.closest('.paper'):null;const y=p?p.scrollTop:scrollY;const tb=document.querySelector('.topbar');const hero=document.querySelector('.hero');if(tb){if(y>70&&y>_ly+4)tb.classList.add('min');else if(y<_ly-4||y<=70)tb.classList.remove('min')}if(hero){if(y>150&&y>_ly+6)hero.classList.add('hmin');else if(y<=60)hero.classList.remove('hmin')}_ly=y;lazify()},true);
 function closeInst(){if(inst){try{inst.unmount&&inst.unmount()}catch(e){}inst=null}}
 function openDet(x){det=x;detail();$('#det').hidden=false}
 function closeDet(){det=-1;closeInst();const d=$('#det');d.hidden=true;d.innerHTML=''}
 function detail(){const i=M.items[det],d=$('#det');closeInst();
  d.innerHTML=`<button class="ib back" id="bk" aria-label="${t('back')}">${ic.l}</button><div class="dst" id="dst"></div><div class="dinfo"><h2>${vgs(i)}${nm(i)}</h2><p>${ds(i)}</p><div class="dpr">${money(i.price)||esc(pp())}</div><div class="dact"><button class="pickbtn ${isPk(i)?'on':''}" id="pk">${ic.heart}<span>${t(isPk(i)?'picked':'pick')}</span></button><button class="ib shr" id="shr" aria-label="${t('share')}">${ic.share}</button></div><small class="trn">${has3d(i)?t('turn'):''}</small></div>`;
  const s=$('#dst');
  if(hasR(i)){const el=document.createElement('div');el.className='rend';s.append(el);try{inst=REN[i.renderer]({item:i,lang:L,rtl:RTL.includes(L),t:tr});inst.mount(el,{item:i,lang:L,rtl:RTL.includes(L),spin:true})}catch(e){closeInst();el.remove();const m=tr('r_unsupported');s.innerHTML=`<div class="emp" role="status">${esc(m==='r_unsupported'?'3D is not supported on this device.':m)}</div>`;const tn=d.querySelector('.trn');if(tn)tn.textContent=''}}
  else if(P3(i)){s.innerHTML=`<model-viewer src="${p3url()}" alt="${nm(i)}" camera-controls auto-rotate auto-rotate-delay="600" rotation-per-second="18deg" environment-image="neutral" exposure="1.15" shadow-intensity="1.2" shadow-softness="1" camera-orbit="0deg 40deg 0.6m" min-camera-orbit="auto 5deg 0.4m" max-camera-orbit="auto 80deg 1.5m" field-of-view="30deg" ar ar-modes="webxr scene-viewer quick-look" ar-scale="auto" ar-placement="floor"><button slot="ar-button" class="arb" type="button" hidden>${ic.ar||""}<span>${esc(arT())}</span></button></model-viewer>`;const mv=s.querySelector('model-viewer'),ab=s.querySelector('.arb');const arOk=()=>{try{if(mv.canActivateAR)ab.hidden=false}catch(e){}};const id=i.id;mv.addEventListener('load',async()=>{try{const u=await p3tex(id);if(u&&det>=0&&M.items[det]===i){const tx=await mv.createTexture(u);mv.model.materials[0].pbrMetallicRoughness.baseColorTexture.setTexture(tx)}}catch(e){}arOk()});setTimeout(arOk,1500);setTimeout(arOk,3500)}
  else if(hasMV(i)||(!GLBURL&&i.glb&&window.__glb)){if(!GLBURL){s.innerHTML='<div class="emp">Loading 3D&hellip;</div>';window.__glb().then(u=>{if(u&&det>=0&&M.items[det]===i)detail()});return}s.innerHTML=`<model-viewer src="${GLBURL}" alt="${nm(i)}" camera-controls auto-rotate auto-rotate-delay="600" rotation-per-second="22deg" environment-image="neutral" exposure="1.3" shadow-intensity="1.1" shadow-softness="1" camera-orbit="25deg 66deg auto" min-camera-orbit="auto 0deg auto" max-camera-orbit="auto 95deg auto" field-of-view="28deg" ar ar-modes="webxr scene-viewer quick-look" ar-scale="auto" ar-placement="floor"><button slot="ar-button" class="arb" type="button" hidden>${ic.ar||""}<span>${esc(arT())}</span></button></model-viewer>`;const mv=s.querySelector('model-viewer'),ab=s.querySelector('.arb');const arOk=()=>{try{if(mv.canActivateAR)ab.hidden=false}catch(e){}};mv.addEventListener('load',arOk);setTimeout(arOk,1200);setTimeout(arOk,3000)}
  else{const pic=PIC(i,'phs');s.innerHTML=`<div class="ph">${pic}</div>${pic?'':`<span class="pend">${t('pending')}</span>`}`}
  if(cOf(i)!='desserts'&&cOf(i)!='drinks')s.insertAdjacentHTML('beforeend','<div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>');$('#bk').onclick=closeDet;$('#pk').onclick=()=>tog(i,$('#pk'));$('#shr').onclick=()=>shareDish(i);lazify();
  let sx=null;const step=dd=>{const v=vis();if(v.length<2)return;det=v[(v.indexOf(det)+dd+v.length)%v.length];detail()};
  {const v=vis(),n=v.length;if(n>1){const k=v.indexOf(det),pi=v[(k-1+n)%n],ni=v[(k+1)%n];const nav=document.createElement('div');nav.className='pnav';nav.innerHTML=`<button type="button" class="pv" aria-label="Previous"><b>&#8249;</b><span>${nm(M.items[pi])}</span></button><button type="button" class="nx" aria-label="Next"><span>${nm(M.items[ni])}</span><b>&#8250;</b></button>`;d.querySelector('.dinfo').append(nav);nav.querySelector('.pv').onclick=()=>step(-1);nav.querySelector('.nx').onclick=()=>step(1)}}
  d.ontouchstart=e=>sx=e.touches[0].clientX;d.ontouchend=e=>{if(sx==null)return;const q=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(q)>90&&!e.target.closest('model-viewer,.rend'))step((q<0?1:-1)*(RTL.includes(L)?-1:1))}}
 function sheet(h){const s=$('#sheet');s.hidden=false;s.innerHTML=`<div class="panel"><div class="grab" aria-hidden="true"></div>${h}</div>`;s.onclick=e=>{if(e.target==s)closeSheet()};try{history.pushState({sh:1},'')}catch(e){}const pm=s.querySelector('.panel');let sy=null;pm.addEventListener('touchstart',e=>{sy=e.touches[0].clientY},{passive:true});pm.addEventListener('touchmove',e=>{if(sy==null)return;const lst=pm.querySelector('.list,.crs');if(lst&&lst.scrollTop>2){sy=null;return}if(e.touches[0].clientY-sy>90){sy=null;closeSheet()}},{passive:true});pm.addEventListener('touchend',()=>{sy=null});return s}
 function closeSheet(){const s=$('#sheet');s.hidden=true;s.innerHTML=''}
 listen(window,'popstate',()=>{const s=$('#sheet');if(s&&!s.hidden)closeSheet()})
 function langPick(){const s=sheet(`<h3>${t('langs')}</h3><input id="lq" placeholder="${t('searchlang')}" autocomplete="off"><div class="list" id="ll"></div>${window.NO_TRANSLATE?'':`<div class="gt"><button class="ib lp" id="gm">${ic.globe} ${t('more')}</button></div>`}`);
  const draw=q=>{const l=$('#ll');l.innerHTML='';Object.keys(UI).filter(k=>UI[k].l&&((UI[k].l+k).toLowerCase().includes(q))).forEach(k=>{const b=E(`<button class="${k==L?'on':''}">${esc(UI[k].l)}</button>`);b.onclick=()=>{L=k;st.set('lang',k);closeSheet();render();if(det>=0)detail()};l.append(b)})};
  draw('');$('#lq').oninput=e=>draw(e.target.value.toLowerCase());
  if($('#gm'))$('#gm').onclick=()=>{closeSheet();window.gtInit=()=>new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'gt2');const d=E('<div id="gt2" style="position:fixed;bottom:10px;left:10px;z-index:30;background:#fff;padding:6px;border-radius:8px"></div>');root.append(d);const sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.body.append(sc)}}
 function picks(){const it=PK.map(id=>M.items.find(i=>i.id==id)).filter(Boolean);
  const row=i=>{const q=QT[i.id]||1,lp=isNum(i.price)?i.price*q:null;return `<div class="qrow" data-i="${esc(i.id)}">${PIC(i,'qimg')}<div class="qi"><b>${vgs(i)} ${nm(i)}</b><small>${isNum(i.price)?money(i.price)+' each':'Price pending'}</small></div><div class="qs"><button data-q="-1" aria-label="Less">−</button><span>${q}</span><button data-q="1" aria-label="More">+</button></div><i class="qp">${lp!=null?money(lp):''}</i><button class="qx" data-r="${esc(i.id)}" aria-label="Remove">✕</button></div>`};
  const tot=it.reduce((a,i)=>a+(isNum(i.price)?i.price*(QT[i.id]||1):0),0),allP=it.every(i=>isNum(i.price));
  const s=sheet(`<div class="phd"><h3>${t('mypicks')}</h3><div class="phb">${it.length?`<button class="xbig shl" id="shl" type="button" aria-label="${t('share')}">${ic.share}</button>`:''}<button class="xbig" type="button" aria-label="Close">✕</button></div></div>${it.length?`<p class="show">Show this to your waiter. No ordering or payment here.</p><div class="list">${it.map(row).join('')}</div><div class="qtot"><span>Total</span><b>${allP?money(tot):money(tot)+' + items with price pending'}</b></div>`:`<small style="display:block;padding:14px;color:var(--mut)">${t('nopicks')}</small>`}`);
  const xb=s.querySelector('.xbig:not(.shl)');if(xb)xb.onclick=closeSheet;const shl=s.querySelector('#shl');if(shl)shl.onclick=()=>{const lines=it.map(x=>rn(x)+' x'+(QT[x.id]||1));const txt=tr('mypicks')+' - '+(M.brand||M.name||'')+'\n'+lines.join('\n')+(allP?'\nTotal: '+money(tot):'');shareData({title:tr('mypicks'),text:txt,url:location.origin+location.pathname},txt)};
  s.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{PK=PK.filter(x=>x!=b.dataset.r);savePk();sync();picks()});
  s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const id=b.closest('.qrow').dataset.i;const q=(QT[id]||1)+ +b.dataset.q;if(q<1){QT[id]=1}else{QT[id]=Math.min(q,20)}picks()})}lazify()
 function hint(){if(st.get('seen','')&&!P.get('hint'))return;const h=E(`<div id="hint"><div class="hc"><div class="hd"><svg viewBox="0 0 24 24"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5l5 1.2c1 .3 1.6 1.2 1.4 2.2L18 19a2 2 0 0 1-2 1.7h-5a2 2 0 0 1-1.6-.8L5.5 14a1.4 1.4 0 0 1 2-2L9 13.5"/></svg></div><p>${t('h_tap')}</p><div class="sp"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div><p>${t('h_swipe')}</p><button class="gb">${t('gotit')}</button></div></div>`);h.onclick=()=>{st.set('seen','1');h.remove()};root.append(h)}
 listen(document,'keydown',e=>{if(e.key=='Escape'){if(!$('#sheet').hidden)closeSheet();else if(det>=0)closeDet()}});
 let rz;listen(window,'resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{dir=0;book()},150)});
 render();hint();
 const o=P.get('open');if(o){const x=M.items.findIndex(i=>i.id==o);if(x>=0){cf=cOf(M.items[x]);render();openDet(x)}}
 teardown=()=>{on.forEach(f=>f());closeInst();GLBURL&&URL.revokeObjectURL(GLBURL);root.innerHTML=''};
}
function unmount(){gen++;if(teardown){teardown();teardown=null}}
function registerRenderer(name,factory){if(typeof name=='string'&&typeof factory=='function')REN[name]=factory}
window.MenuApp={mount,unmount,registerRenderer};
if(!window.MENU_MANUAL){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',()=>mount());else mount()}
})();


(function(){
const st=document.createElement('style');
st.textContent=`.t3{font:800 12px/1 sans-serif!important;background:linear-gradient(#ffd566,#e0a526)!important;color:#2b170b!important;border-radius:6px!important;padding:4px 8px!important;margin-left:8px;vertical-align:middle;box-shadow:0 0 0 2px #2b170b33,0 2px 6px #0004;letter-spacing:.5px;display:inline-block}
.t3::before{content:"\\25C6 "}
.dish.d3{box-shadow:none!important}
.b3n{margin:6px 12px;padding:10px 12px;border-radius:14px;background:#e0a526;color:#2b170b;font:700 14px/1.3 sans-serif;display:flex;align-items:center;gap:10px;justify-content:space-between}
.b3n button{border:0;border-radius:99px;background:#2b170b;color:#ffd566;font:700 13px sans-serif;padding:7px 12px;white-space:nowrap}
.topbar.min{padding-bottom:4px}`;
document.head.append(st);
const go=()=>{const o=document.querySelector('.b3n');if(o)o.remove();return;const a=document.querySelector('.hero');if(!a||document.querySelector('.b3n'))return;
 const n=(window.P3D&&P3D.ids||[]).length;const b=document.createElement('div');b.className='b3n';
 b.innerHTML='<span>'+n+' dishes in 3D. Look for the gold 3D badge in Starters and Main course.</span>';
 a.after(b)};
const mk=()=>{document.querySelectorAll('.dish').forEach(d=>{if(d.querySelector('.t3'))d.classList.add('d3')})};
new MutationObserver(()=>{go();mk()}).observe(document.body,{childList:true,subtree:true});go();mk();
})();

(function(){
const st=document.createElement('style');
st.textContent=`#app{position:relative;overflow:hidden}
#book{position:absolute!important;left:0;right:0;top:0;bottom:0;z-index:1}
.paper{box-sizing:border-box;padding-top:var(--gh,300px)!important}
.topbar,.hero,.b3n{position:relative!important;z-index:20;transition:transform .28s ease}
.topbar{position:relative!important}.topbar::after{content:'';position:absolute;left:0;right:0;top:100%;height:34px;background:linear-gradient(#2b170b,#2b170bbb 35%,#2b170b00);pointer-events:none;z-index:25}
.hero{max-height:none!important;height:110px!important;margin:8px 12px 4px!important}
.hero.hmin{max-height:none!important;opacity:1!important;margin:8px 12px 4px!important}
.topbar.min header{max-height:64px!important;opacity:1!important;padding-top:inherit!important;padding-bottom:inherit!important}
.b3n{margin:10px 12px 14px!important}
.paper{background:linear-gradient(#2b170b 0,#2b170b calc(100% - 44px),#2b170b99 calc(100% - 22px),#2b170b00 100%) 0 0/100% var(--gh,300px) no-repeat local,linear-gradient(90deg,#e6d5b0,#f6ecd6 7%,#f6ecd6) !important}
#det{z-index:60!important}
.sheet{z-index:70!important}
#app.gh .topbar,#app.gx .hero,#app.gx .b3n{transform:translateY(-110vh)}`;
document.head.append(st);
const app=()=>document.getElementById('app');
const gh=()=>{const a=app();if(!a)return;let m=0;a.querySelectorAll('.topbar,.hero,.b3n').forEach(e=>{m=Math.max(m,e.offsetTop+e.offsetHeight+(e.classList.contains('hero')||e.classList.contains('b3n')?16:0))});
 if(m>0&&Math.abs((parseFloat(a.style.getPropertyValue('--gh'))||0)-m)>1)a.style.setProperty('--gh',m+'px')};
const ro=new ResizeObserver(gh);let seen=new WeakSet();
const watch=()=>{const a=app();if(!a)return;a.querySelectorAll('.topbar,.hero,.b3n,.topbar header,.sbar').forEach(e=>{if(!seen.has(e)){seen.add(e);ro.observe(e)}});const p=a.querySelector('.paper');if(p&&p.scrollTop<=30){a.classList.remove('gh');a.classList.remove('gx')}gh()};
new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});watch();addEventListener('resize',gh);
const lastY=new WeakMap();
document.addEventListener('scroll',e=>{const p=e.target&&e.target.closest?e.target.closest('.paper'):null;if(!p)return;const a=app();if(!a)return;
 const y=p.scrollTop,l=lastY.get(p)||0,d=y-l;
 if(y<=30){a.classList.remove('gh');a.classList.remove('gx')}else{a.classList.add('gx');if(d<-10)a.classList.remove('gh');else if(d>10&&y>120){a.classList.add('gh');const q=document.getElementById('sq');if(q&&document.activeElement===q)q.blur()}}
 if(Math.abs(d)>10||y<=30)lastY.set(p,y)},true);
})();
(function(){let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{const p=document.querySelector('.paper');if(p)p.dispatchEvent(new Event('scroll'))},200)}).observe(document.body,{childList:true,subtree:true})})();
(function(){const s=document.createElement('style');s.textContent='#app .hero,#app .b3n{display:none!important}';document.head.append(s)})();
/* cinematic dish reveal for the View screen */
(function(){
const css=document.createElement('style');css.textContent=`
#det .dst.cine{background:radial-gradient(ellipse at 50% 38%,#4a2a14 0%,#1d0f07 55%,#0c0603 100%)!important;perspective:900px;overflow:hidden;position:relative}
#det .dst.cine:before{content:"";position:absolute;left:50%;top:-8%;width:130%;height:80%;transform:translateX(-50%);background:conic-gradient(from 160deg at 50% 0,#0000 0deg,#ffd9a044 18deg,#0000 36deg,#ffd9a02a 54deg,#0000 72deg);filter:blur(10px);opacity:0;animation:cb 1.6s .2s forwards;pointer-events:none}
@keyframes cb{to{opacity:1}}
#det .cine .ph{background:none!important;position:relative;transform-style:preserve-3d;animation:rise 1.4s cubic-bezier(.2,.8,.2,1) both;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}
#det .cine .ph>*{filter:saturate(1.12) contrast(1.06)}
#det .cine .ph img,#det .cine .ph .spi,#det .cine .ph [class*=phs]{border-radius:50%!important;box-shadow:0 40px 60px -20px #000c,0 0 0 6px #f6ecd622,inset -18px -22px 40px #0006,inset 14px 14px 30px #fff2}
@keyframes rise{0%{transform:translateY(46%) scale(.35) rotateX(70deg);opacity:0;filter:blur(8px)}60%{opacity:1}100%{transform:translateY(0) scale(1) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));filter:none}}
#det .cine .ph:after{content:"";position:absolute;left:8%;right:8%;bottom:-9%;height:14%;background:radial-gradient(#000a,#0000 70%);transform:translateZ(-40px)}
#det .cine canvas.emb{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen}
#det .cine .steam{display:none}
`;document.head.append(css);
function emb(box){const c=document.createElement('canvas');c.className='emb';box.append(c);const x=c.getContext('2d');let W,H,P=[];const fit=()=>{W=c.width=box.clientWidth;H=c.height=box.clientHeight};fit();const n=26;for(let i=0;i<n;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*2.2+.6,v:Math.random()*.0012+.0004,a:Math.random()*6.3});let on=true;(function f(t){if(!on||!c.isConnected)return;x.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v*16;p.a+=.02;if(p.y<-.05){p.y=1.05;p.x=Math.random()}const px=(p.x+Math.sin(p.a)*.015)*W,py=p.y*H;const g=x.createRadialGradient(px,py,0,px,py,p.r*5);g.addColorStop(0,'rgba(255,190,90,.9)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,p.r*5,0,6.3);x.fill()});requestAnimationFrame(f)})();}
function tilt(box,ph){let tx=0,ty=0,cx=0,cy=0;const set=(a,b)=>{tx=a;ty=b};box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();set(((e.clientY-r.top)/r.height-.5)*-18,((e.clientX-r.left)/r.width-.5)*24)});box.addEventListener('pointerleave',()=>set(0,0));window.addEventListener('deviceorientation',e=>{if(e.beta==null)return;set(Math.max(-14,Math.min(14,(e.beta-50)*-.4)),Math.max(-18,Math.min(18,e.gamma*.5)))},{passive:true});let t0=performance.now();(function f(t){if(!ph.isConnected)return;const d=(t-t0)/1000,ax=tx||Math.sin(d*.6)*4,ay=ty||Math.cos(d*.5)*7;cx+=(ax-cx)*.08;cy+=(ay-cy)*.08;ph.style.setProperty('--rx',cx.toFixed(2)+'deg');ph.style.setProperty('--ry',cy.toFixed(2)+'deg');requestAnimationFrame(f)})(t0)}
const mo=new MutationObserver(()=>{const d=document.getElementById('det');if(!d||d.hidden)return;const s=d.querySelector('.dst');if(!s||s.classList.contains('cine'))return;const ph=s.querySelector('.ph');if(!ph)return;s.classList.add('cine');tilt(s,ph)});
mo.observe(document.body,{childList:true,subtree:true});
})();
(function(){const s=document.createElement('style');s.textContent='.tabs.more{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent)}';document.head.append(s);
const upd=()=>{document.querySelectorAll('.tabs').forEach(t=>t.classList.toggle('more',t.scrollWidth-t.clientWidth-t.scrollLeft>6))};
document.addEventListener('scroll',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('tabs'))upd()},true);
new MutationObserver(()=>requestAnimationFrame(upd)).observe(document.body,{childList:true,subtree:true});addEventListener('resize',upd);setTimeout(upd,300)})();

(function(){const c=document.createElement('style');c.textContent='.pnav{display:flex;justify-content:space-between;gap:10px;margin:12px 4px 4px;width:100%}.pnav button{flex:1;min-width:0;display:flex;align-items:center;gap:6px;background:#ffffff14;border:1px solid #f6ecd633;color:#f6ecd6;border-radius:14px;padding:8px 10px;font:600 13px/1.2 sans-serif}.pnav .nx{justify-content:flex-end;text-align:right}.pnav span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.pnav b{font-size:24px;line-height:1;color:#e0a526;flex:none}#det .cine canvas.emb{display:none!important}';document.head.append(c)})();
(function(){
const MAP={'Chicken Biryani':'b','Chicken Fry 4 Pcs':'c','Chicken Fry Wet':'c','Pudina Chicken Fry (4 Pc)':'c'};
const CR={b:'Pexels (free licence): chicken biryani on banana leaf',c:'Pexels (free licence): fried chicken, plated',f:'Pexels (free licence): fish frying'};
const st=document.createElement('style');st.textContent='@keyframes kb{from{transform:scale(1)}to{transform:scale(1.07)}}#det .cine .ph>*{animation:kb 8s ease-in-out infinite alternate}#det .cvid{position:relative;width:min(78vw,300px);aspect-ratio:1;border-radius:50%;overflow:hidden;margin:auto;box-shadow:0 40px 60px -20px #000c,0 0 0 6px #f6ecd622;z-index:2}#det .cvid video{width:100%;height:100%;object-fit:cover;display:block}#det .ccr{position:absolute;left:0;right:0;bottom:6px;text-align:center;font:11px sans-serif;color:#f6ecd699;z-index:3}';document.head.append(st);
addEventListener('load',()=>setTimeout(()=>['b','c','s'].forEach(k=>{const s=document.createElement('script');s.src='clip_'+k+'.js?v=20261129l';s.async=true;document.head.append(s)}),800));
const mo=new MutationObserver(()=>{const d=document.getElementById('det');if(!d||d.hidden)return;const s=d.querySelector('.dst.cine');if(!s||s.querySelector('.cvid'))return;const h=d.querySelector('h2');if(!h)return;const k=MAP[h.textContent.trim()];const src=k&&window.CLIPS&&CLIPS[k];if(!src)return;const ph=s.querySelector('.ph');if(!ph)return;const w=document.createElement('div');w.className='cvid';const v=document.createElement('video');v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.src=src;w.append(v);ph.style.display='none';ph.after(w);s.insertAdjacentHTML('beforeend','<div class="ccr">'+CR[k]+'</div>');v.play().catch(()=>{})});
mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
})();

(function(){const c=document.createElement('style');c.textContent='#det .smk{position:absolute;left:0;right:0;top:6%;width:100%;height:62%;object-fit:cover;mix-blend-mode:screen;opacity:.75;pointer-events:none;z-index:4;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}';document.head.append(c);
const mo=new MutationObserver(()=>{const d=document.getElementById('det');if(!d||d.hidden)return;const s=d.querySelector('.dst.cine');if(!s||s.querySelector('.smk'))return;if(!(window.CLIPS&&CLIPS.s))return;const v=document.createElement('video');v.className='smk';v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.src=CLIPS.s;s.append(v);v.play().catch(()=>{})});
mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']})})();
