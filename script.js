const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const bookingForm = document.querySelector('#booking-form');
const bookingEmail = 'martin@tinetwork.com';

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const get = (key) => String(data.get(key) || '').trim();
    const subject = encodeURIComponent(`Booking request - ${get('name')} - ${get('date')}`);
    const body = encodeURIComponent([
      'New Ramos Transportation booking request',
      '',
      `Name: ${get('name')}`,
      `Phone: ${get('phone')}`,
      `Email: ${get('email') || 'Not provided'}`,
      `Pickup date: ${get('date')}`,
      `Pickup time: ${get('time')}`,
      `Pickup address: ${get('pickup')}`,
      `Destination address: ${get('destination')}`,
      `Service type: ${get('service')}`,
      '',
      'Additional details:',
      get('details') || 'None provided',
      '',
      'Note: Please confirm ride availability directly with the client.'
    ].join('\n'));

    window.location.href = `mailto:${bookingEmail}?subject=${subject}&body=${body}`;
  });
}
