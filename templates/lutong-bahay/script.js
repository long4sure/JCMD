// Marks JS as available, so the reveal styles only hide content when the script can show it again
document.documentElement.classList.add('js');

// Nav border/shadow once the page scrolls
const nav = document.getElementById('main-nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Hamburger menu
const ham = document.getElementById('nav-ham');
const mob = document.getElementById('nav-mobile');
function setMenu(open) {
  if (open) mob.style.top = Math.max(0, nav.getBoundingClientRect().bottom) + 'px';
  ham.classList.toggle('open', open);
  mob.classList.toggle('open', open);
  ham.setAttribute('aria-expanded', String(open));
  ham.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
ham.addEventListener('click', () => setMenu(!mob.classList.contains('open')));
mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mob.classList.contains('open')) { setMenu(false); ham.focus(); } });
window.addEventListener('resize', () => { if (window.innerWidth > 860 && mob.classList.contains('open')) setMenu(false); });

// Scroll reveal (styles only apply when reduced motion isn't requested)
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      el.classList.add('visible');
      obs.unobserve(el);
      // Once revealed, hand the element back to its own styles so hover effects work without delay
      el.addEventListener('transitionend', () => { el.classList.remove('reveal', 'visible'); el.style.transitionDelay = ''; }, { once: true });
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4 * 0.07) + 's';
  obs.observe(el);
});

// Philippine time (Asia/Manila), so "today" and "open now" are right wherever the visitor is
function manilaNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

// Ulam of the day
const SPECIALS = [
  'Sinigang na Baboy',  // Sunday
  'Chicken Adobo',      // Monday
  'Bicol Express',      // Tuesday
  'Pinakbet',           // Wednesday
  'Lechon Kawali',      // Thursday
  'Paksiw na Bangus',   // Friday
  'Kare-Kare',          // Saturday
];

// Opening hours: Mon–Sat 6:00–20:00, Sun 6:00–14:00
function openStatus({ day, minutes }) {
  const open = 6 * 60, close = day === 0 ? 14 * 60 : 20 * 60;
  if (minutes >= open && minutes < close) {
    const left = close - minutes;
    return { open: true, text: left <= 60 ? 'Bukas pa, pero magsasara na within the hour' : 'Bukas na! Open until ' + (day === 0 ? '2:00 PM' : '8:00 PM') };
  }
  return { open: false, text: minutes < open ? 'Sarado pa. Bukas ng 6:00 AM' : 'Sarado na. Balik kayo bukas, 6:00 AM' };
}

try {
  const now = manilaNow();
  const special = SPECIALS[now.day] || SPECIALS[1];
  document.getElementById('special-hero').textContent = special;
  document.getElementById('special-menu').textContent = special;
  const s = openStatus(now);
  document.getElementById('open-status').textContent = s.text;
  document.getElementById('open-dot').classList.add(s.open ? 'is-open' : 'is-closed');
} catch (e) {
  // Older browsers without time zone support keep the static defaults in the HTML
}
