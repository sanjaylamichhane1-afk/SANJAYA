const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('is-scrolled', window.scrollY > 20);
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = item.dataset.src;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
}
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

const PHONE = '977XXXXXXXXXX';
const form = document.getElementById('reservationForm');
const formError = document.getElementById('formError');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (formError) formError.textContent = '';
    const data = Object.fromEntries(new FormData(form).entries());
    const today = new Date().toISOString().split('T')[0];
    if (!data.name || !data.phone || !data.guests || !data.date || !data.time) {
      if (formError) formError.textContent = 'Please fill in all required fields.';
      return;
    }
    if (data.date < today) {
      if (formError) formError.textContent = 'Please choose a future date.';
      return;
    }
    const msg = `Reservation Request - SANGAN Café\nName: ${data.name}\nPhone: ${data.phone}\nGuests: ${data.guests}\nDate: ${data.date}\nTime: ${data.time}\nSpecial requests: ${data.requests || 'None'}\n\n(This is a request, not a confirmed reservation.)`;
    fetch('http://localhost:5000/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: data.name, phone: data.phone, guests: parseInt(data.guests), date: data.date, time: data.time, requests: data.requests })
    }).catch(() => {});
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  });
}
