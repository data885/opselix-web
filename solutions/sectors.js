'use strict';
const cards = Array.from(document.querySelectorAll('.cards article'));
const links = Array.from(document.querySelectorAll('.switch a'));
const choices = document.querySelector('header details');
const short = document.querySelector('.short');
// Simulations only change this page. Keep the original copy and the unit labels for reset.
const examples = {
  export: ([quotes, calls, samples]) => [quotes, calls - 1, samples],
  stock: ([order, stock]) => [order, stock + 20, Math.max(0, order - stock - 20)],
  waste: ([total, shipped]) => [total, shipped + 150, total - shipped - 150],
  group: ([total, a, b]) => [total - 1, a, b - 1]
};
for (const card of cards) {
  const control = card.querySelector('.try');
  const description = card.querySelector('aside p');
  const figures = Array.from(card.querySelectorAll('dd'));
  if (!control || !description || figures.length !== 3 || !examples[card.id]) continue;
  const original = figures.map(item => item.firstChild.textContent);
  const values = original.map(Number);
  const result = examples[card.id](values);
  if (![...values, ...result].every(n => Number.isInteger(n) && n >= 0)) continue;
  const intro = description.textContent;
  const action = control.textContent;
  control.hidden = false;
  control.addEventListener('click', () => {
    const done = card.classList.toggle('tried');
    figures.forEach((item, index) => {
      item.firstChild.textContent = done ? String(result[index]) : original[index];
      item.parentElement.classList.toggle('changed', done && result[index] !== values[index]);
    });
    description.textContent = done ? control.dataset.result : intro;
    control.textContent = done ? control.dataset.reset : action;
  });
}

function current() {
  const target = (!location.hash || location.hash === '#video') && short ? '#' + short.dataset.example : location.hash;
  return cards.find(card => '#' + card.id === target) || cards[0];
}
function showSector() {
  const active = current();
  if (short && location.hash !== '#video') short.querySelector('video').pause();
  cards.forEach(card => { card.hidden = card !== active; });
  links.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  document.querySelectorAll('header nav [hreflang]').forEach(link => {
    const language = link.getAttribute('hreflang');
    const sameVideo = (active.id === 'stock' && ['ar', 'en'].includes(language)) ||
      (active.id === 'export' && language === 'az');
    link.hash = short && location.hash === '#video' && sameVideo ? 'video' : active.id;
  });
}
showSector();
window.addEventListener('hashchange', showSector);
links.forEach(link => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showSector();
  current().focus({preventScroll:true});
  if (matchMedia('(max-width:820px)').matches) {
    document.querySelector('.switch').scrollIntoView({block:'start'});
  }
}));
window.addEventListener('popstate', showSector);
document.addEventListener('click', event => { if (!choices.contains(event.target)) choices.open = false; });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && choices.open) {
    choices.open = false;
    choices.querySelector('summary').focus();
  }
});
if (short) {
  short.querySelector('.see').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const card = document.getElementById(short.dataset.example);
    if (location.hash !== '#' + card.id) history.pushState(null, '', '#' + card.id);
    showSector();
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'start'});
  });
}
const button = document.querySelector('#share');
const notice = document.querySelector('[role=status]');
button.hidden = false;
if (!navigator.share) button.textContent = button.dataset.copy;
button.addEventListener('click', async () => {
  const anchor = short && location.hash === '#video' ? 'video' : current().id;
  const url = document.querySelector('link[rel=canonical]').href + '#' + anchor;
  notice.textContent = '';
  if (navigator.share) {
    try {
      await navigator.share({title: document.title, url});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    notice.textContent = button.dataset.copied;
  } catch {
    notice.textContent = url;
  }
});
