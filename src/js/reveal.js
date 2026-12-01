// Fades elements in as they scroll into view. Add class "rv" to anything that should fade.
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(e.isIntersecting){e.target.style.transitionDelay=(n++*.14)+'s';e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.12});
function start(){
  document.querySelectorAll('.rv,.cnr,.seal').forEach(e=>io.observe(e));
  const draw=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');draw.unobserve(e.target)}}),{threshold:.02});
  document.querySelectorAll('.arch').forEach(a=>draw.observe(a));
}
// begin once the landing page has started to fade, so guests see the arch draw itself in
if(document.getElementById('landing'))addEventListener('invite:open',()=>setTimeout(start,650),{once:true});else start();
