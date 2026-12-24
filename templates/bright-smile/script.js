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
  el.style.transitionDelay = (i % 3 * 0.08) + 's';
  obs.observe(el);
});

// ── Philippine time (Asia/Manila), wherever the visitor is ──
function manilaParts() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit',
    weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  return {
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
    isoDate: `${get('year')}-${get('month')}-${get('day')}`,
  };
}

// Open-now status. Hours: Mon–Fri 9:00–18:00, Sat 9:00–15:00, Sun closed
const HOURS = { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 15] };
const fmt = h => (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM');
function nextOpening(day) {
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (HOURS[d]) return (i === 1 ? 'tomorrow' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d]) + ' at ' + fmt(HOURS[d][0]);
  }
  return '';
}

let today = null;
try {
  today = manilaParts();
  const h = HOURS[today.day];
  const isOpen = !!h && today.minutes >= h[0] * 60 && today.minutes < h[1] * 60;
  let text;
  if (isOpen) text = 'Open today until ' + fmt(h[1]);
  else if (h && today.minutes < h[0] * 60) text = 'Closed now · opens today at ' + fmt(h[0]);
  else text = 'Closed now · opens ' + nextOpening(today.day);
  document.getElementById('open-status').textContent = text;
  document.getElementById('open-dot').classList.add(isOpen ? 'is-open' : 'is-closed');
} catch (e) {
  // Older browsers without time zone support keep the static text in the HTML
}

// ── Appointment form (demo: validates in the browser, sends nothing) ──
const form = document.getElementById('book-form');
const statusEl = document.getElementById('b-status');
const submitBtn = document.getElementById('b-submit');
const fields = {
  name: document.getElementById('b-name'),
  phone: document.getElementById('b-phone'),
  service: document.getElementById('b-service'),
  date: document.getElementById('b-date'),
};
if (today) fields.date.min = today.isoDate;

function setError(input, msg) {
  const err = document.getElementById(input.id + '-err');
  err.textContent = msg || '';
  if (msg) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}
Object.values(fields).forEach(input => input.addEventListener('input', () => setError(input, '')));
fields.service.addEventListener('change', () => setError(fields.service, ''));

const normalisePhone = v => v.replace(/[\s\-()]/g, '');
const validPhone = v => /^(09\d{9}|\+639\d{9}|639\d{9})$/.test(normalisePhone(v));
const prettyPhone = v => { const d = normalisePhone(v).replace(/^\+?63/, '0'); return d.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3'); }; // non-breaking spaces keep the number on one line
const prettyDate = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric' });

function validate() {
  const errors = [];
  const name = fields.name.value.trim();
  if (name.length < 2) errors.push([fields.name, 'Please enter your full name.']);
  if (!fields.phone.value.trim()) errors.push([fields.phone, 'Please enter your mobile number.']);
  else if (!validPhone(fields.phone.value)) errors.push([fields.phone, 'Please enter a PH mobile number, like 0917 123 4567.']);
  if (!fields.service.value) errors.push([fields.service, 'Please choose a service.']);
  const date = fields.date.value;
  if (!date) errors.push([fields.date, 'Please choose a preferred date.']);
  else if (today && date < today.isoDate) errors.push([fields.date, 'Please choose today or a future date.']);
  else if (new Date(date + 'T00:00:00').getDay() === 0) errors.push([fields.date, "We're closed on Sundays. Please pick Monday to Saturday."]);
  return errors;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  Object.values(fields).forEach(input => setError(input, ''));
  statusEl.textContent = ''; statusEl.className = 'form-status';

  const errors = validate();
  if (errors.length) {
    errors.forEach(([input, msg]) => setError(input, msg));
    statusEl.textContent = errors.length === 1 ? 'Please check the highlighted field.' : `Please check the ${errors.length} highlighted fields.`;
    statusEl.className = 'form-status error';
    errors[0][0].focus();
    return;
  }

  // Simulate a short send so the button state feels real; nothing leaves the browser.
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  setTimeout(() => {
    const first = fields.name.value.trim().split(/\s+/)[0];
    const service = /^not sure/i.test(fields.service.value) ? 'consultation' : fields.service.value.toLowerCase() + ' appointment';
    statusEl.textContent = `Salamat, ${first}! We'll text ${prettyPhone(fields.phone.value)} within clinic hours to confirm your ${service} on ${prettyDate(fields.date.value)}.`;
    statusEl.className = 'form-status success';
    form.reset();
    if (today) fields.date.min = today.isoDate;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Request Appointment';
  }, 700);
});
