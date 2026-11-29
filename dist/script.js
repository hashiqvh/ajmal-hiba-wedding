const weddingTime = new Date('2026-12-28T11:30:00+05:30').getTime();
function updateCountdown(){const remaining=Math.max(0,weddingTime-Date.now());const total=Math.floor(remaining/1000);const values={days:Math.floor(total/86400),hours:Math.floor(total/3600)%24,minutes:Math.floor(total/60)%60,seconds:total%60};for(const [id,value] of Object.entries(values))document.getElementById(id).textContent=String(value).padStart(2,'0');if(remaining===0)document.getElementById('countdown-label').textContent='CELEBRATING A BEAUTIFUL BEGINNING';}
updateCountdown();setInterval(updateCountdown,1000);
document.getElementById('calendar').addEventListener('click',()=>{const contents=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ajmal and Hiba//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:ajmal-hiba-20261228@wedding-invitation','DTSTAMP:20261129T000000Z','DTSTART:20261228T060000Z','SUMMARY:Ajmal & Hiba Fathima - Nikkah','LOCATION:Grand Auditorium\\, Kaipamangalam-12\\, Kerala\\, India','DESCRIPTION:Join us for the Nikkah ceremony and lunch. Nikkah at 11:30 AM India time.','END:VEVENT','END:VCALENDAR',''].join('\r\n');const url=URL.createObjectURL(new Blob([contents],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Ajmal-and-Hiba-Wedding.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);const toast=document.getElementById('toast');toast.textContent='Calendar invitation downloaded. Open it to save the date.';toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),6000);});


// A real opening interaction, rather than a simulated loading delay.
const welcome = document.getElementById('card-welcome');
const openEnvelope = document.getElementById('open-envelope');
const replayIntro = document.getElementById('replay-intro');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let openingTimer;
let opening = false;
let previousOverflow = '';
function finishOpening() {
  clearTimeout(openingTimer);
  welcome.close();
  document.documentElement.style.overflow = previousOverflow;
  welcome.classList.remove('opening');
  opening = false;
  openEnvelope.removeAttribute('aria-disabled');
  document.getElementById('couple-names').focus({preventScroll: true});
}
function showEnvelope() {
  if (welcome.open) return;
  previousOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  welcome.showModal();
  openEnvelope.focus({preventScroll: true});
}
openEnvelope.addEventListener('click', () => {
  if (opening) return;
  if (reducedMotion.matches) {finishOpening();return;}
  opening = true;
  openEnvelope.setAttribute('aria-disabled', 'true');
  welcome.classList.add('opening');
  openingTimer = setTimeout(finishOpening, 2150);
});
document.getElementById('skip-intro').addEventListener('click', finishOpening);
welcome.addEventListener('cancel', event => {event.preventDefault();finishOpening();});
reducedMotion.addEventListener('change', () => {if (reducedMotion.matches && opening) finishOpening();});
replayIntro.addEventListener('click', () => {
  window.scrollTo({top:0,behavior:'instant'});
  showEnvelope();
});
if (typeof welcome.showModal === 'function') {
  replayIntro.hidden = false;
  showEnvelope();
}
