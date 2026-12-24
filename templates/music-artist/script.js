// nav scroll
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 30), { passive: true });

// hamburger
const ham = document.getElementById('nav-ham');
const mob = document.getElementById('nav-mobile');
if (ham && mob) {
  ham.addEventListener('click', () => {
    const open = ham.classList.toggle('open');
    mob.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    ham.classList.remove('open'); mob.classList.remove('open'); document.body.style.overflow = '';
  }));
}

// reveal
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal,.reveal-s').forEach((el, i) => {
  el.style.transitionDelay = (i % 5 * 0.07) + 's';
  obs.observe(el);
});

// booking form (demo: validates in the browser, sends nothing anywhere)
const bForm = document.getElementById('booking-form');
const bStatus = document.getElementById('br-status');
const bSubmit = document.getElementById('br-submit');
if (bForm) {
  bForm.addEventListener('submit', e => {
    e.preventDefault();
    bStatus.textContent = '';
    bStatus.className = 'form-status';
    const name = document.getElementById('br-name').value.trim();
    const email = document.getElementById('br-email-f').value.trim();
    const type = document.getElementById('br-type').value;
    const msg = document.getElementById('br-msg').value.trim();
    if (!name || !email || !type || !msg) {
      bStatus.textContent = 'Please fill in all required fields.';
      bStatus.className = 'form-status error';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      bStatus.textContent = 'Please enter a valid email.';
      bStatus.className = 'form-status error';
      return;
    }
    // Simulate a short send so the button state feels real; nothing leaves the browser.
    bSubmit.disabled = true;
    bSubmit.textContent = 'Sending…';
    setTimeout(() => {
      const first = name.split(/\s+/)[0];
      bStatus.textContent = `Thanks, ${first}! This is a demo booking form, so nothing was sent. On a real artist site, this would reach the booking team.`;
      bStatus.className = 'form-status success';
      bForm.reset();
      bSubmit.disabled = false;
      bSubmit.textContent = 'Send It →';
    }, 700);
  });
}
