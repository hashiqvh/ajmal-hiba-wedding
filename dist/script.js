const weddingTime = new Date('2026-12-28T11:30:00+05:30').getTime();
function updateCountdown(){const remaining=Math.max(0,weddingTime-Date.now());const total=Math.floor(remaining/1000);const values={days:Math.floor(total/86400),hours:Math.floor(total/3600)%24,minutes:Math.floor(total/60)%60,seconds:total%60};for(const [id,value] of Object.entries(values))document.getElementById(id).textContent=String(value).padStart(2,'0');if(remaining===0)document.getElementById('countdown-label').textContent='CELEBRATING A BEAUTIFUL BEGINNING';}
updateCountdown();setInterval(updateCountdown,1000);
document.getElementById('calendar').addEventListener('click',()=>{const contents=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ajmal and Hiba//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:ajmal-hiba-20261228@wedding-invitation','DTSTAMP:20261129T000000Z','DTSTART:20261228T060000Z','SUMMARY:Ajmal & Hiba Fathima - Nikkah','LOCATION:Grand Auditorium\\, Kaipamangalam-12\\, Kerala\\, India','DESCRIPTION:Join us for the Nikkah ceremony and lunch. Nikkah at 11:30 AM India time.','END:VEVENT','END:VCALENDAR',''].join('\r\n');const url=URL.createObjectURL(new Blob([contents],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Ajmal-and-Hiba-Wedding.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);const toast=document.getElementById('toast');toast.textContent='Calendar invitation downloaded. Open it to save the date.';toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),6000);});

// Animate with progressive enhancement: content stays readable if JS is unavailable.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver;
let petalCleanup;
const activeReveals = new Set();
function startInvitationMotion() {
  if (motionPreference.matches) return;
  const hero = document.querySelector('.hero');
  const petals = document.createElement('div');
  petals.className = 'hero-petals';
  petals.setAttribute('aria-hidden', 'true');
  [7, 18, 32, 68, 82, 93].forEach((left, index) => {
    const petal = document.createElement('span');
    petal.className = 'hero-petal';
    petal.style.cssText = `--left:${left}%;--drift:${index % 2 ? -36 : 36}px;--duration:${3.6 + index * .12}s;--delay:${index * .1}s`;
    petals.append(petal);
  });
  hero.append(petals);
  petalCleanup = setTimeout(() => petals.remove(), 4900);
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      revealObserver.unobserve(entry.target);
      const animation = entry.target.animate([
        {opacity: 0, transform: 'translateY(24px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 900, easing: 'cubic-bezier(.16,1,.3,1)'});
      activeReveals.add(animation);
      animation.finished.then(() => activeReveals.delete(animation)).catch(() => activeReveals.delete(animation));
    });
  }, {threshold: .12});
  document.querySelectorAll('.invitation > .greeting, .invitation > h2, .families > div:not(.family-amp), .celebration > h2, .event-details, .countdown-wrap, .venue-art, .venue-copy, .closing').forEach(element => revealObserver.observe(element));
}
function stopInvitationMotion() {
  revealObserver?.disconnect();
  clearTimeout(petalCleanup);
  document.querySelector('.hero-petals')?.remove();
  activeReveals.forEach(animation => animation.cancel());
  activeReveals.clear();
}
motionPreference.addEventListener('change', () => {
  stopInvitationMotion();
  if (!motionPreference.matches) startInvitationMotion();
});
startInvitationMotion();
