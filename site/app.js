const grid=document.getElementById('grid'),q=document.getElementById('q'),cat=document.getElementById('cat');
document.getElementById('y').textContent=new Date().getFullYear();
const items=window.NEXIQUAR_CATALOG||[];
[...new Set(items.map(i=>i.category))].sort().forEach(c=>{const o=document.createElement('option');o.value=o.textContent=c;cat.appendChild(o);});
function esc(s){return String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function iconHtml(i){return /^https?:|^icons\//.test(i.icon)?`<img class="icon" src="${esc(i.icon)}" alt="" width="52" height="52">`:`<div class="icon">${esc(i.icon)}</div>`;}
function render(){
 const needle=q.value.toLowerCase();
 const list=items.filter(i=>(!cat.value||i.category===cat.value)&&JSON.stringify(i).toLowerCase().includes(needle));
 grid.innerHTML=list.map(i=>`<article class="card">${iconHtml(i)}<h2>${esc(i.name)}</h2>
 <div class="desc">${esc(i.description)}</div>
 <div class="meta">${esc(i.category)} · ${esc(i.platform)} · v${esc(i.version)}${i.size?' · '+esc(i.size):''}</div>
 ${i.specialCheck?`<div class="status">${esc(i.specialCheck)}</div>`:''}
 <div class="status ${i.downloadUrl?'ok':''}">${esc(i.status)}</div>
 <div class="btns">
 ${i.downloadUrl?`<a class="btn" href="${esc(i.downloadUrl)}">⬇ Scarica</a>`:'<span class="btn">Download in arrivo</span>'}
 ${i.archiveUrl?`<a class="btn ghost" href="${esc(i.archiveUrl)}" target="_blank" rel="noopener">archive.org</a>`:''}
 </div></article>`).join('')||'<p>Nessuna app trovata.</p>';
}
q.addEventListener('input',render);cat.addEventListener('change',render);render();
