'use strict';
const cards = Array.from(document.querySelectorAll('.cards article'));
const links = Array.from(document.querySelectorAll('.switch a'));
const choices = document.querySelector('header details');
const short = document.querySelector('.short');
function current() {
  const target = location.hash === '#video' && short ? '#' + short.dataset.example : location.hash;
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
  document.querySelectorAll('nav [hreflang]').forEach(link => { link.hash = active.id; });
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
  const url = document.querySelector('link[rel=canonical]').href + '#' + current().id;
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
