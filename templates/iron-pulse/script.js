// Marks JS as available, so the reveal styles only hide content when the script can show it again
document.documentElement.classList.add('js');

// Nav border once the page scrolls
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
  el.style.transitionDelay = (i % 3 * 0.08) + 's';
  obs.observe(el);
});

// Open-now status in Philippine time (Asia/Manila), wherever the visitor is
// Hours: Mon–Fri 5:00–23:00, Sat 6:00–22:00, Sun 7:00–19:00
const HOURS = { 0: [7, 19], 1: [5, 23], 2: [5, 23], 3: [5, 23], 4: [5, 23], 5: [5, 23], 6: [6, 22] };
const fmt = h => (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM');

function manilaNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

try {
  const { day, minutes } = manilaNow();
  const [open, close] = HOURS[day];
  const isOpen = minutes >= open * 60 && minutes < close * 60;
  let text;
  if (isOpen) text = close * 60 - minutes <= 60 ? 'Open now · closing within the hour' : 'Open now · until ' + fmt(close);
  else if (minutes < open * 60) text = 'Closed · opens today at ' + fmt(open);
  else text = 'Closed · opens tomorrow at ' + fmt(HOURS[(day + 1) % 7][0]);
  document.getElementById('open-status').textContent = text;
  document.getElementById('open-dot').classList.add(isOpen ? 'is-open' : 'is-closed');
} catch (e) {
  // Older browsers without time zone support keep the static text in the HTML
}
