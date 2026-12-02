// 1. Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  }
});

// 2. Room filter
const chips = document.querySelectorAll('.chip');
const rooms = document.querySelectorAll('.room');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const type = chip.dataset.filter;
    rooms.forEach((room) => {
      room.classList.toggle('hidden', type !== 'all' && room.dataset.type !== type);
    });
  });
});

// 3. Booking form
const form = document.getElementById('bookingForm');
const message = document.getElementById('formMessage');
const checkin = document.getElementById('checkin');
const checkout = document.getElementById('checkout');

const today = new Date().toISOString().split('T')[0];
checkin.min = today;
checkout.min = today;

checkin.addEventListener('change', () => {
  checkout.min = checkin.value || today;
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = [
    document.getElementById('name'),
    document.getElementById('email'),
    document.getElementById('roomType'),
    checkin,
    checkout,
  ];
  fields.forEach((f) => f.classList.remove('invalid'));

  const missing = fields.filter((f) => !f.value.trim());
  if (missing.length) {
    missing.forEach((f) => f.classList.add('invalid'));
    showMessage('Fill in all fields before reserving.', 'error');
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields[1].value);
  if (!emailOk) {
    fields[1].classList.add('invalid');
    showMessage('Enter a valid email address.', 'error');
    return;
  }

  const nights = (new Date(checkout.value) - new Date(checkin.value)) / 86400000;
  if (nights < 1) {
    checkout.classList.add('invalid');
    showMessage('Check-out must be at least one day after check-in.', 'error');
    return;
  }

  const total = nights * Number(fields[2].value);
  showMessage(
    `Thanks, ${fields[0].value.trim()}. ${nights} night(s) total Nu. ${total.toLocaleString()}. We will email you to confirm.`,
    'ok'
  );
  form.reset();
});

// 4. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
