'use strict';

document.documentElement.classList.add('js-enabled');

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-menu');
const mobile = window.matchMedia('(max-width: 700px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  menu.classList.toggle('is-collapsed', !open);
}

setMenu(!mobile.matches);
mobile.addEventListener('change', () => setMenu(!mobile.matches));

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;

  menu.querySelectorAll('a').forEach(item => {
    item.classList.toggle('active', item === link);
    if (item === link) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  });
  if (mobile.matches) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && menu.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Move the highlighted service card, wrapping at either end.
const services = Array.from(document.querySelectorAll('.service-card'));
let activeService = services.findIndex(card => card.classList.contains('is-active'));

document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    const direction = button.dataset.service === 'next' ? 1 : -1;
    activeService = (activeService + direction + services.length) % services.length;
    services.forEach((card, index) => {
      card.classList.toggle('is-active', index === activeService);
    });
  });
});

// Reorder the existing trainer cards, without inventing additional trainers.
const trainerList = document.querySelector('#trainer-list');
document.querySelectorAll('[data-trainer]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.trainer === 'next') {
      trainerList.append(trainerList.firstElementChild);
    } else {
      trainerList.prepend(trainerList.lastElementChild);
    }
  });
});

// The static demo validates the email locally; there is no mailing backend.
const form = document.querySelector('#subscribe-form');
const message = document.querySelector('#subscribe-message');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) return;
  message.textContent = 'Email validated. This demo does not send subscriptions.';
  form.reset();
});

// Cycle through the original review and two clearly labelled demo reviews.
const testimonialCard = document.querySelector('.testimonial__card');
const reviewQuote = testimonialCard.querySelector('blockquote');
const reviewAuthor = testimonialCard.querySelector('figcaption strong');
const reviewLocation = testimonialCard.querySelector('figcaption span');
const reviewNavigation = testimonialCard.querySelector('.testimonial__arrows');
const reviews = [
  { quote: reviewQuote.textContent, author: reviewAuthor.textContent, location: reviewLocation.textContent },
  {
    quote: '“The workouts are easy to follow, and I love having a clear routine. Each session helps me feel more confident, and the variety of classes makes it easy to stay motivated.”',
    author: 'Emma Wilson',
    location: 'Demo testimonial'
  },
  {
    quote: '“I enjoy the friendly atmosphere and the balance between strength and cardio training. It is great to have a routine that fits my schedule and keeps me looking forward to each session.”',
    author: 'Daniel Brooks',
    location: 'Demo testimonial'
  }
];
let activeReview = 0;

reviewQuote.setAttribute('aria-live', 'polite');
reviewQuote.setAttribute('aria-atomic', 'true');
reviewNavigation.setAttribute('aria-label', 'Browse testimonials');

reviewNavigation.querySelectorAll('button').forEach(button => {
  button.disabled = false;
  button.addEventListener('click', () => {
    const direction = button.classList.contains('arrow--next') ? 1 : -1;
    activeReview = (activeReview + direction + reviews.length) % reviews.length;
    const review = reviews[activeReview];
    reviewQuote.textContent = review.quote;
    reviewAuthor.textContent = review.author;
    reviewLocation.textContent = review.location;
  });
});
