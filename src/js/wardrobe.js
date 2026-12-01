// Wardrobe deck: each card sticks while the next one slides over it.
const looks=[...document.querySelectorAll('.look')];
// a card taller than the screen must stick by its bottom edge, or guests could never read its last lines
const measure=()=>looks.forEach(l=>l.style.setProperty('--h',l.offsetHeight+'px'));
new ResizeObserver(measure).observe(document.getElementById('deck'));
document.fonts.ready.then(measure);
let queued=false;
function settle(){
  queued=false;
  looks.forEach((l,i)=>{
    const next=looks[i+1];if(!next)return;
    const a=l.getBoundingClientRect(),b=next.getBoundingClientRect();
    l.firstElementChild.style.setProperty('--over',Math.max(0,Math.min(1,1-(b.top-a.top)/a.height)).toFixed(3));
  });
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(settle)}},{passive:true});
