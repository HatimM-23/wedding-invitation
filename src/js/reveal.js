// Fades elements in as they scroll into view. Add class "rv" to anything that should fade.
const show=(es,o)=>{let n=0;es.forEach(e=>{if(e.isIntersecting){e.target.style.transitionDelay=(n++*.14)+'s';e.target.classList.add('in');o.unobserve(e.target)}})};
const io=new IntersectionObserver(show,{rootMargin:'0px 0px -12% 0px',threshold:.12});
// the page cannot scroll the footer above that bottom 12%, so footer items use the whole screen
const ioEnd=new IntersectionObserver(show,{threshold:.01});
function start(){
  document.querySelectorAll('.rv,.cnr,.seal').forEach(e=>(e.closest('.foot-note')?ioEnd:io).observe(e));
  const draw=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');draw.unobserve(e.target)}}),{threshold:.02});
  document.querySelectorAll('.arch').forEach(a=>draw.observe(a));
}
// begin once the landing page has started to fade, so guests see the arch draw itself in
if(document.getElementById('landing'))addEventListener('invite:open',()=>setTimeout(start,650),{once:true});else start();
