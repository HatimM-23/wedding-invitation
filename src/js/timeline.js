// The gold thread fills, and the blossom travels, as the guest scrolls through the events.
const line=document.getElementById('line'),fill=document.getElementById('fill'),mark=document.getElementById('mark'),rows=[...document.querySelectorAll('.row')],places=[...document.querySelectorAll('.place')];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0;
function tick(){
  const b=line.getBoundingClientRect(),target=Math.max(0,Math.min(b.height,innerHeight*.56-b.top));
  cur+=(target-cur)*(still?1:.09);
  fill.style.height=cur+'px';
  mark.style.transform=`translateY(${cur}px) rotate(${still?0:cur*.12}deg)`;
  const near=Math.min(...places.map(p=>Math.abs(cur-(p.offsetTop+p.offsetHeight/2))));
  mark.style.opacity=Math.max(0,Math.min(1,(near-30)/24));
  rows.forEach(r=>r.classList.toggle('lit',cur>r.offsetTop+r.offsetHeight/2-2));
  requestAnimationFrame(tick);
}
tick();
