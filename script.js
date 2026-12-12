/* =========================================================
   PORTFOLIO SCRIPT - beginner friendly, each part explained
   ========================================================= */

// Tell CSS that JavaScript is running (used by the .reveal animation)
document.documentElement.classList.remove('no-js');

// ---------- 1. Mobile menu (hamburger) ----------
const menuBtn  = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.classList.toggle('open', isOpen);
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// Close the menu after clicking any link
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  });
});

// ---------- 2. Navbar background + back-to-top button on scroll ----------
const navbar = document.getElementById('navbar');
const toTop  = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  toTop.classList.toggle('show', window.scrollY > 500);
  highlightActiveLink();
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- 3. Highlight the nav link of the section you are viewing ----------
const sections = document.querySelectorAll('main section[id]');
const links    = document.querySelectorAll('.nav-links a');

function highlightActiveLink() {
  let current = '';
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  links.forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
highlightActiveLink();

// ---------- 4. Typing effect in the hero ----------
const roles = ['Java Developer', 'Full Stack Developer', 'Spring Boot Developer', 'Problem Solver'];
const typedText = document.getElementById('typedText');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const word = roles[roleIndex];
  typedText.textContent = word.substring(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(typeEffect, 90);
  } else if (!deleting) {
    deleting = true;               // finished typing, pause, then delete
    setTimeout(typeEffect, 1500);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 45);
  } else {
    deleting = false;              // move to next word
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 300);
  }
}
typeEffect();

// ---------- 5. Reveal elements as they scroll into view ----------
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);   // animate only once
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  // Very old browsers: just show everything
  revealItems.forEach(function (item) { item.classList.add('visible'); });
}

// ---------- 6. Contact form: validate, then open the email app ----------
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const MY_EMAIL = 'gayathribalamurugan2005a@gmail.com';

form.addEventListener('submit', function (event) {
  event.preventDefault();   // stop the page from reloading

  const name    = document.getElementById('name');
  const email   = document.getElementById('email');
  const message = document.getElementById('message');
  const fields  = [name, email, message];

  // reset previous errors
  fields.forEach(function (f) { f.classList.remove('error'); });
  note.className = 'form-note';

  // check empty fields
  let valid = true;
  fields.forEach(function (f) {
    if (f.value.trim() === '') { f.classList.add('error'); valid = false; }
  });
  if (!valid) { note.textContent = 'Please fill in all the fields.'; return; }

  // simple email check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    email.classList.add('error');
    note.textContent = 'Please enter a valid email address.';
    return;
  }

  // build a mailto link so the message opens in the visitor's email app
  const subject = encodeURIComponent('Portfolio enquiry from ' + name.value.trim());
  const body = encodeURIComponent(
    message.value.trim() + '\n\n— ' + name.value.trim() + '\n' + email.value.trim()
  );
  window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + subject + '&body=' + body;

  note.classList.add('success');
  note.textContent = 'Thanks! Your email app should open with the message ready to send.';
  form.reset();
});

// ---------- 7. Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();