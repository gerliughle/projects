const art = {
 strata: `<svg viewBox="0 0 480 270" aria-hidden="true"><rect width="480" height="270" fill="#efc593"/><circle cx="332" cy="76" r="42" fill="#fff2be"/>${Array.from({length:22},(_,i)=>`<path transform="translate(0 ${80+i*11})" d="M0 0 Q110 ${-74+i*6} 220 0 T480 -15 V300 H0Z" fill="${['#c67749','#ab5439','#783b30','#df985d','#683e35','#423035'][i%6]}"/>`).join('')}</svg>`,
 wind: `<svg viewBox="0 0 480 270" aria-hidden="true"><rect width="480" height="270" fill="#14384c"/>${Array.from({length:35},(_,i)=>`<path transform="translate(0 ${i*10-40})" d="M0 0 C150 -100 280 115 480 -20" fill="none" stroke="#76d5cc" stroke-opacity="${i%5===0?.9:.35}"/>`).join('')}<path d="M45 210 Q140 80 260 129 T434 60" fill="none" stroke="#ffd493" stroke-width="3" stroke-dasharray="6 6"/><g fill="#ffd493"><circle cx="45" cy="210" r="6"/><circle cx="434" cy="60" r="6"/><path d="M231 119l-24 -19 6 16 -12 13Z"/></g></svg>`,
 terrain: `<svg viewBox="0 0 480 270" aria-hidden="true"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#a4c3a5" stroke-opacity=".12"/></pattern></defs><rect width="480" height="270" fill="#243d32"/><rect width="480" height="270" fill="url(#grid)"/>${Array.from({length:12},(_,i)=>`<path d="M-20 ${35+i*14} Q65 ${-40+i*16} 140 ${38+i*12} T300 ${55+i*10} T510 ${20+i*15}" fill="none" stroke="#a6c89b" stroke-opacity="${.25+i*.035}"/>`).join('')}<path d="M200 -10 C100 50 320 65 240 110 S130 150 280 210" fill="none" stroke="#83c5c1" stroke-width="4" opacity=".85"/></svg>`,
 colony: `<svg viewBox="0 0 480 270" aria-hidden="true"><rect width="480" height="270" fill="#3a3024"/><g transform="translate(0 28)"><g fill="none" stroke="#c5a375" stroke-width="2" opacity=".65"><path d="M240 0V45Q240 70 160 80T85 150M240 45Q240 70 320 80T395 150M160 80L205 160M320 80L275 160M85 150L45 190M395 150L440 190"/>${[[240,45,14],[160,80,25],[320,80,25],[85,150,30],[395,150,30],[205,160,19],[275,160,19]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.55}" fill="#68523b"/>`).join('')}</g>${Array.from({length:55},(_,i)=>`<circle cx="${(i*83+17)%480}" cy="${(i*47+11)%200}" r="1" fill="#d6b98e" opacity=".35"/>`).join('')}</g></svg>`
};
// Keep section membership independent of push activity. Unranked cards go last.
const ranks = new Map((window.PROJECT_ORDER || []).map((id, index) => [id, index]));
const rank = p => ranks.get(p.id) ?? ranks.size;
const projects = [...window.PROJECTS].sort((a, b) => rank(a) - rank(b));
const active = document.querySelector('#active');
const others = document.querySelector('#projects');

for(const p of projects){
 const card=document.createElement(p.url?'a':'article');card.className='project';
 if(p.url){card.href=p.url;}
 const visual=document.createElement('div');visual.className='visual';
 const fallback = () => { visual.innerHTML = art[p.art] || art.terrain; };
 if (p.image) {
   const image = new Image();
   image.alt = '';
   image.loading = 'lazy';
   image.onerror = fallback;
   image.src = p.image;
   visual.append(image);
 } else {
   fallback();
 }
 card.append(visual);
 const content=document.createElement('div');content.className='content';
 const meta=document.createElement('div');meta.className='meta';
 const category=document.createElement('span');category.textContent=p.category;
 const status=document.createElement('span');status.className=p.url?'status live':'status';status.textContent=p.url?(p.action || 'OPEN ↗'):'COMING SOON';meta.append(category,status);
 const title=document.createElement('h3');title.textContent=p.name;
 const desc=document.createElement('p');desc.textContent=p.description;
 content.append(meta,title,desc);
 for (const key of ['now', 'next']) {
   if (!p[key]) continue;
   const row = document.createElement('p');
   row.className = 'milestone';
   const label = document.createElement('strong');
   label.textContent = key;
   row.append(label, p[key]);
   content.append(row);
 }
 card.append(content);
 if (p.id === 'hangar') card.id = 'hangar-title';
 (p.active ? active : others).append(card);
}

function showCount(selector, group) {
  document.querySelector(selector).textContent =
    String(group.childElementCount).padStart(2, '0') + ' ENTRIES';
}
showCount('#active-count', active);
showCount('#count', others);
