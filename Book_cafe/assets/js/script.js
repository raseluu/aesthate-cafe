// ===== Mobile Menu Toggle =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// ===== Smooth Scroll for Membership Button =====
const joinBtn = document.querySelector('.join-membership');
const membershipSection = document.querySelector('.membership');

if (joinBtn && membershipSection) {
  joinBtn.addEventListener('click', () => {
    membershipSection.scrollIntoView({ behavior: 'smooth' });
  });
}

// ===== Smooth Scroll for Event Register Buttons =====
const eventButtons = document.querySelectorAll('.event-register-btn');
const eventForm = document.querySelector('#event-form');

eventButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (eventForm) {
      eventForm.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
