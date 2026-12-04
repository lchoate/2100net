document.documentElement.classList.add('js');
const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('#navigation').classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}});
const clock=document.querySelector('[data-arizona-time]');
const netStatus=document.querySelector('[data-net-status]');
const arizonaTime=new Intl.DateTimeFormat('en-US',{timeZone:'America/Phoenix',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function updateClock(now=new Date()){
 const parts=arizonaTime.formatToParts(now);
 const hour=Number(parts.find(part=>part.type==='hour').value);
 if(clock)clock.textContent=arizonaTime.format(now)+' Arizona time';
 if(netStatus){
  const onAir=hour===21;
  const message=onAir?'2100 Net is on the air':'Every night · 9–10 PM Arizona time';
  if(netStatus.textContent!==message)netStatus.textContent=message;
  netStatus.classList.toggle('net-on-air',onAir);
 }
}
updateClock();
if(clock||netStatus){
 setInterval(updateClock,1000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateClock()});
}
