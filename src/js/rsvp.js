// RSVP: opens the form, checks it, and saves it through the original Google Apps Script.
// The script replies from inside a hidden iframe; a one-time code (nonce) matches the reply to this submission.
const RSVP_WEB_APP_URL='https://script.google.com/macros/s/AKfycbxd2l0pNQdUAKRu9d-gumHrqz3GzcHuIdDFL1vZJfZs5iuzrlsLyPrjVK-x7TDFQX0x/exec';
const $=id=>document.getElementById(id);
const form=$('rsvpForm'),dialog=$('rsvpDialog'),retry=$('tryAgain'),thanks=$('thanks'),error=$('rsvpError'),send=$('rsvpSubmit');
let pending=false,submitted=!!history.state?.weddingRsvpComplete;

const open=d=>{document.body.style.overflow='hidden';d.showModal()};
for(const d of [dialog,retry]){
  d.addEventListener('close',()=>{if(thanks.hidden)document.body.style.overflow=''});
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
}
$('rsvpYes').addEventListener('click',()=>{if(!pending){form.reset();error.hidden=true}open(dialog)});
$('rsvpNo').addEventListener('click',()=>open(retry));

function setPending(on){pending=on;send.disabled=on;send.textContent=on?'Sending response…':'Send response'}
function complain(input,text){say(text);input.setCustomValidity(text);input.reportValidity()}

function submitToSheet(payload){
  return new Promise((resolve,reject)=>{
    if(!RSVP_WEB_APP_URL.startsWith('https://script.google.com/macros/s/'))return reject(new Error('The RSVP form is not connected yet. Please contact the hosts directly.'));
    const nonce=crypto.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const post=document.createElement('form');
    Object.assign(post,{method:'POST',action:RSVP_WEB_APP_URL,target:$('rsvpFrame').name,acceptCharset:'UTF-8'});
    post.style.display='none';
    for(const [name,value] of Object.entries({...payload,nonce})){const i=document.createElement('input');i.type='hidden';i.name=name;i.value=String(value??'');post.appendChild(i)}
    const timer=setTimeout(()=>{done();reject(new Error('We could not confirm your response. Please check your connection and try again.'))},45000);
    function done(){clearTimeout(timer);removeEventListener('message',onMessage);post.remove()}
    function onMessage({data}){
      if(!data||data.type!=='wedding-rsvp-result'||data.nonce!==nonce)return;
      done();
      data.ok?resolve(data):reject(new Error(data.message||'We could not save your response. Please try again.'));
    }
    addEventListener('message',onMessage);
    document.body.appendChild(post);
    post.submit();
  });
}

const fields=[...form.querySelectorAll('input:not(.honeypot)')];
const say=text=>{error.textContent=text;error.hidden=false};
form.addEventListener('input',()=>{for(const i of fields)i.setCustomValidity('');error.hidden=true});
// also said in writing, because some in-app browsers do not show the built-in warning bubble
form.addEventListener('invalid',()=>{if(error.hidden)say('Please check that every field is filled in correctly.')},true);
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(pending||!form.reportValidity())return;
  const arrive=$('arrivalDate'),leave=$('departureDate'),arriveAt=$('arrivalTime'),leaveAt=$('departureTime'),phone=$('whatsappNumber').value.replace(/\D/g,'');
  // spaces alone do not count as an answer
  const blank=fields.find(i=>!i.value.trim());
  if(blank)return complain(blank,'Please fill in this field.');
  if(!/^\d{10}$/.test(phone))return complain($('whatsappNumber'),'Enter a valid 10-digit WhatsApp number.');
  if(leave.value<arrive.value)return complain(leave,'Departure date must be on or after the arrival date.');
  if(leave.value===arrive.value&&leaveAt.value<=arriveAt.value)return complain(leaveAt,'Departure time must be after the arrival time.');
  error.hidden=true;setPending(true);
  try{
    // arrivalLocation and transportMode are the Apps Script's names for the arrival city and arrival transport
    await submitToSheet({guestName:$('guestName').value.trim(),whatsappNumber:phone,
      arrivalLocation:$('arrivalCity').value.trim(),arrivalDate:arrive.value,arrivalTime:arriveAt.value,transportMode:$('arrivalTransport').value.trim(),
      departureCity:$('departureCity').value.trim(),departureDate:leave.value,departureTime:leaveAt.value,departureTransport:$('departureTransport').value.trim(),
      guestCount:$('guestCount').value,website:$('rsvpWebsite').value});
    thanks.hidden=false;
    dialog.close();form.reset();
    document.body.style.overflow='hidden';
    submitted=true;
    history.pushState({weddingRsvpComplete:true},'','#thank-you');
    thanks.focus({preventScroll:true});
  }catch(err){
    console.error('RSVP submission failed:',err);
    say(err.message||'Something went wrong. Please try again.');
    error.scrollIntoView({block:'nearest'});
  }finally{setPending(false)}
});
// Once an RSVP is sent, going back (or forward, or returning from another site) always leads to the landing page
function toLanding(){
  thanks.hidden=true;
  for(const d of [dialog,retry])if(d.open)d.close();
  document.body.style.overflow='';
  history.replaceState(null,'',location.pathname+location.search);
  dispatchEvent(new Event('invite:close'));
}
addEventListener('popstate',()=>{if(submitted)toLanding()});
addEventListener('pageshow',e=>{if(e.persisted&&submitted)toLanding()});
