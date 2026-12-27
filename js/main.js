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
