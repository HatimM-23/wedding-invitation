// Landing page: the envelope opens in one continuous move and its letter is the real page.
// Sends "invite:open" when the page may start revealing itself; "invite:close" brings the envelope back.
const $=id=>document.getElementById(id),landing=$('landing'),tap=$('openTarget'),page=$('invitation'),photo=$('sceneImage');
const [backStage,frontStage]=landing.querySelectorAll('.env-stage'),front=landing.querySelector('.flap-front'),back=landing.querySelector('.flap-back');
const wait=ms=>new Promise(r=>setTimeout(r,ms)),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
history.scrollRestoration='manual';

// The envelope in the photo: top-left corner, the directions along its top edge and down its side, and its tilt.
const E={x:95,y:668,u:[.9908,-.1355],v:[.1355,.9908],tilt:7.788*Math.PI/180},AXIS='.9908,-.1355,0';
const LETTER={width:610,left:48,start:28};          // in photo pixels, measured inside the envelope
const T={insideShown:120,letterShown:300,flap:1900,letter:1050,reveal:3350,end:4700}; // milliseconds; the stages overlap, nothing waits for anything
const clamp=n=>Math.max(0,Math.min(1,n)),span=(t,a,b)=>clamp((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const sine=t=>.5-.5*Math.cos(Math.PI*t),smooth=t=>t*t*t*(t*(t*6-15)+10);

// where the photo sits on this screen (cover on phones, contain on wider ones)
function fit(){
  const b=photo.getBoundingClientRect(),cover=getComputedStyle(photo).objectFit==='cover',k=Math[cover?'max':'min'](b.width/941,b.height/1672);
  return {k,x:b.left+(b.width-941*k)/2,y:b.top+(b.height-1672*k)/2};
}
// The whole scene is seen through a camera. The letter slides straight out of the pocket while the camera
// follows it, moves in and straightens, until the letter is exactly the screen. Returns both transforms at time t.
function frame(t,s,W,w,h){
  const upp=LETTER.width/w,vEnd=-(h*upp)-16,a=span(t,T.letter,T.end);
  const v=mix(LETTER.start,vEnd,sine(a)),c=smooth(clamp((a-.06)/.86)),push=1+.03*sine(span(t,0,T.letter*2));
  const at=(u,q)=>[E.x+u*E.u[0]+q*E.v[0],E.y+u*E.u[1]+q*E.v[1]],L=at(LETTER.left+LETTER.width/2,v);
  const mid=at(353,200),C=[mid[0]*s.k+s.x,mid[1]*s.k+s.y],seen=[C[0]+push*(L[0]*s.k+s.x-C[0]),C[1]+push*(L[1]*s.k+s.y-C[1])];
  // the letter's top eases towards the top of the screen without ever going past it
  const soft=.5*(seen[1]+Math.hypot(seen[1],90)),top=mix(seen[1],soft,smooth(span(a,0,.34)));
  const Q=[mix(seen[0],W/2,c),mix(top,0,c)],z=s.k*push,sc=z*Math.pow((w/LETTER.width)/z,c),r=E.tilt*c,cs=Math.cos(r)*sc,sn=Math.sin(r)*sc;
  const m=[cs,sn,-sn,cs,Q[0]-(cs*L[0]-sn*L[1]),Q[1]-(sn*L[0]+cs*L[1])],O=at(LETTER.left,v),n=x=>+x.toFixed(5);
  const p=[(cs*E.u[0]-sn*E.u[1])*upp,(sn*E.u[0]+cs*E.u[1])*upp,(cs*E.v[0]-sn*E.v[1])*upp,(sn*E.v[0]+cs*E.v[1])*upp,cs*O[0]-sn*O[1]+m[4],sn*O[0]+cs*O[1]+m[5]];
  return {scene:`matrix(${m.map(n)})`,page:`matrix(${p.map(n)})`,angle:180*smooth(span(t,0,T.flap)),p,v};
}
let run=null;
async function open(){
  // a second tap skips to the page, but not a double-tap or an impatient tap while loading
  if(run){if(run.anims&&performance.now()-run.began>800)run.anims.forEach(a=>{try{a.finish()}catch{}});return}
  run={};
  landing.classList.add('is-waiting');
  const complete=await Promise.race([ready,wait(5000).then(()=>false)]);
  landing.classList.remove('is-waiting');
  if(still){dispatchEvent(new Event('invite:open'));return done()}
  if(!complete)return fadeIn();
  const s=fit(),W=landing.clientWidth,h=landing.clientHeight;
  page.style.opacity=0;
  document.body.classList.add('playing');
  const w=page.offsetWidth,N=141,F=Array.from({length:N},(_,i)=>frame(i/(N-1)*T.end,s,W,w,h)),o={duration:T.end,fill:'both',easing:'linear'};
  // at the very end the page sits exactly where it will stay
  const left=(W-w)/2;F[N-1].page=`matrix(1, 0, 0, 1, ${left}, 0)`;
  const fade=(a,b)=>[{opacity:1},{opacity:1,offset:a/T.end},{opacity:0,offset:b/T.end},{opacity:0}];
  // what is inside the envelope appears only once the flap is moving, while it is still covered
  const appear=(a,from)=>[{opacity:from},{opacity:from,offset:a/T.end},{opacity:1,offset:(a+60)/T.end}];
  const scene=F.map(f=>({transform:f.scene}));
  run.began=performance.now();
  run.anims=[
    page.animate(F.map(f=>({transform:f.page})),o),
    page.animate([...appear(T.letterShown,0),{opacity:1}],o),
    backStage.animate(scene,o),frontStage.animate(scene,o),
    front.animate(F.map(f=>({transform:`rotate3d(${AXIS},${Math.min(90,f.angle).toFixed(3)}deg)`,opacity:f.angle<90?1:0})),o),
    back.animate(F.map(f=>({transform:`rotate3d(${AXIS},${(Math.max(90,f.angle)-180).toFixed(3)}deg)`,opacity:f.angle<90?0:1})),o),
    backStage.animate([...appear(T.insideShown,.01),...fade(3100,4300).slice(1)],o),frontStage.animate(fade(3500,4400),o),photo.animate(fade(2400,3600),o),
    landing.animate([{backgroundColor:'#F6F0E5'},{backgroundColor:'#F6F0E5',offset:.5},{backgroundColor:'#EAD9C6'}],o),
  ];
  // the arch begins to draw itself from the bottom up while the letter is still settling
  let told=false;const tell=()=>{if(!told){told=true;dispatchEvent(new Event('invite:open'))}};
  const timer=setTimeout(tell,T.reveal);
  await run.anims[0].finished;clearTimeout(timer);tell();done();
}
function done(){
  document.body.classList.remove('playing','fading');document.body.classList.add('opened');
  landing.hidden=true;run?.anims?.forEach(a=>a.cancel());page.style.opacity='';scrollTo(0,0);run=null;
}
// If any layer is missing (a very slow connection, or a picture that failed), the envelope would open broken:
// the page fades in over it instead.
async function fadeIn(){
  document.body.classList.add('fading');
  dispatchEvent(new Event('invite:open'));
  run.began=performance.now();
  run.anims=[page.animate([{opacity:0},{opacity:1}],{duration:1100,easing:'ease-in-out'})];
  await run.anims[0].finished.catch(()=>{});
  done();
}
// true once every picture the opening cannot do without is ready to draw, false if one of them failed
const usable=i=>i.decode().catch(()=>{if(!(i.complete&&i.naturalWidth))throw new Error(i.src)});
// beside the landing photo, so this works from every version's address
const other=n=>{const i=new Image();i.src=new URL(`${n}.webp`,photo.src).href;return i};
const layers=Promise.all([...landing.querySelectorAll('img'),...page.querySelectorAll('.hang img'),other('paper'),other('arch-col')].map(usable)).then(()=>true,()=>false);
// Pictures that have only just become visible can be drawn a moment late, and the letter would show without the
// envelope around it. So the layers are drawn in place from the start, too faintly to see, and a tap only turns them up.
function prime(){
  const {k,x,y}=fit();
  for(const stage of [backStage,frontStage])stage.style.transform=`matrix(${k},0,0,${k},${x},${y})`;
  landing.classList.add('is-primed');
}
const nextFrame=()=>new Promise(requestAnimationFrame);
const ready=layers.then(async ok=>{
  if(ok&&!still){prime();await Promise.race([nextFrame().then(nextFrame).then(nextFrame),wait(300)])}
  return ok;
});
const place=()=>{if(!run&&!landing.hidden&&landing.classList.contains('is-primed'))prime()};
addEventListener('resize',place);
photo.addEventListener('animationend',place); // the photo has finished easing in
wait(1000).then(()=>{tap.disabled=false});
tap.addEventListener('click',open);
// used when a guest presses Back after the RSVP thank-you
addEventListener('invite:close',()=>{document.body.classList.remove('opened');landing.hidden=false;tap.disabled=false;scrollTo(0,0);place()});
