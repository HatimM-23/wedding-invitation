// Landing page: opens the invitation with a gentle fade once its artwork is ready.
const landing=document.getElementById('landing'),openTarget=document.getElementById('openTarget');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ready=src=>{const i=new Image();i.src=src;return i.decode().catch(()=>{})};
if(landing){
  history.scrollRestoration='manual';
  const base=import.meta.env.BASE_URL;
  const needed=['landing-background','paper','arch-head','arch-col','corner','top'].map(n=>ready(`${base}art/${n}.webp`));
  // a tap is always accepted; if artwork is still loading we finish that first, for 5 seconds at most
  const loaded=Promise.race([Promise.all(needed),wait(5000)]);
  wait(1200).then(()=>{openTarget.disabled=false});
  openTarget.addEventListener('click',async()=>{
    openTarget.disabled=true;
    landing.classList.add('is-waiting');
    await loaded;
    document.body.classList.add('opened');
    scrollTo(0,0);
    landing.classList.add('is-opening');
    dispatchEvent(new Event('invite:open'));
    setTimeout(()=>{landing.hidden=true},1900);
  });
  // used when a guest presses Back after the RSVP thank-you
  addEventListener('invite:close',()=>{
    document.body.classList.remove('opened');
    landing.classList.remove('is-opening','is-waiting');
    landing.hidden=false;openTarget.disabled=false;
    scrollTo(0,0);
  });
}
