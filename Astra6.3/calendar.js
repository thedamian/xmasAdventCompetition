const calendar = document.querySelector('#calendar');
const dialog = document.querySelector('dialog');
const photo = dialog.querySelector('img');
const warning = document.querySelector('aside');
const error = document.querySelector('#error');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'christmas-memories:2026';
const opened = new Set();
let active;
let busy = false;
let warningTimer;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (!Array.isArray(saved)) throw new Error('Invalid progress');
  saved.forEach(day => opened.add(day));
} catch (cause) {
  console.warn(cause);
  error.textContent = 'Saved progress could not be read on this device.';
}

function refresh() {
  const now = new Date();
  let count = 0;
  for (const button of calendar.children) {
    const day = Number(button.dataset.day);
    const locked = now < new Date(2026, 11, day);
    const seen = !locked && opened.has(day);
    const today = !locked && now < new Date(2026, 11, day + 1);
    if (seen) count++;
    button.classList.toggle('locked', locked);
    button.classList.toggle('today', today);
    button.classList.toggle('opened', seen);
    button.style.backgroundImage = seen ? `url("photos/${day}-small.webp")` : '';
    button.setAttribute('aria-label', `December ${day}, ${locked ? 'locked' : seen ? 'opened' : 'open photo'}`);
    button.querySelector('small').innerHTML = locked ? icon('lock') : today ? 'Today' : '✦';
  }
  document.querySelector('#count').textContent = `${count} of 31 opened`;
  document.querySelector('progress').value = count;
}

function icon(name) {
  return `<svg viewBox="0 0 24 24"><use href="#${name}"/></svg>`;
}

function scheduleMidnight() {
  refresh();
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  setTimeout(scheduleMidnight, tomorrow - now + 50);
}

function zoom(closing) {
  const door = active.getBoundingClientRect();
  const image = photo.getBoundingClientRect();
  const x = door.left + door.width / 2 - image.left - image.width / 2;
  const y = door.top + door.height / 2 - image.top - image.height / 2;
  const scale = Math.min(door.width / image.width, door.height / image.height) * .15;
  const tiny = `translate(${x}px, ${y}px) scale(${scale})`;
  dialog.classList.toggle('visible', !closing);
  return photo.animate({ transform: closing ? ['none', tiny] : [tiny, 'none'] }, {
    duration: motion.matches ? 0 : 1250,
    easing: 'ease-in-out'
  }).finished;
}

async function reveal(button, day) {
  if (busy || active) return;
  refresh();
  clearTimeout(warningTimer);
  if (button.classList.contains('locked')) {
    warning.querySelector('strong').textContent = `No, no, no… Wait until Dec ${day}!`;
    warning.classList.add('show');
    warningTimer = setTimeout(() => warning.classList.remove('show'), 3600);
    return;
  }
  warning.classList.remove('show');
  active = button;
  busy = true;
  button.setAttribute('aria-busy', 'true');
  button.classList.add('opening');
  photo.alt = `Christmas memory for December ${day}`;
  photo.src = `photos/${day}.webp`;
  try {
    await Promise.all([
      photo.decode(),
      ...button.querySelector('.door').getAnimations().map(animation => animation.finished)
    ]);
  } catch (cause) {
    console.error(cause);
    error.textContent = `Could not open the December ${day} photo. Please try again.`;
    button.classList.remove('opening');
    button.removeAttribute('aria-busy');
    active = null;
    busy = false;
    return;
  }
  dialog.showModal();
  await zoom(false);
  opened.add(day);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...opened]));
    error.textContent = '';
  } catch (cause) {
    console.warn(cause);
    error.textContent = 'Progress could not be saved. It will last only until you reload.';
  }
  refresh();
  button.classList.remove('opening');
  button.removeAttribute('aria-busy');
  busy = false;
}

async function closePhoto() {
  if (busy || !active) return;
  busy = true;
  await zoom(true);
  dialog.close();
  photo.removeAttribute('src');
  active.focus({ preventScroll: true });
  active = null;
  busy = false;
}

dialog.addEventListener('click', closePhoto);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closePhoto();
});

for (let day = 1; day <= 31; day++) {
  const button = document.createElement('button');
  const motif = ['star', 'tree', 'flake', 'gift'][(day - 1) % 4];
  button.className = 'window';
  button.dataset.day = day;
  button.innerHTML = `<span class="door" aria-hidden="true">${icon(motif)}<b>${day}</b><small></small></span>`;
  button.addEventListener('click', () => reveal(button, day));
  calendar.append(button);
}
scheduleMidnight();
document.addEventListener('visibilitychange', refresh);

const bulbs = Array.from({ length: 9 }, (_, i) => {
  const x = 20 + i * 40;
  const y = 8 + 24 * (1 - ((x - 180) / 180) ** 2);
  const color = i % 2 ? 'accent' : 'warning';
  return `<path d="M${x} ${y}v6" stroke="var(--cp-text-muted)"/>
    <ellipse cx="${x}" cy="${y + 10}" rx="4" ry="6" fill="var(--cp-${color})"/>`;
}).join('');
document.querySelector('#lights').innerHTML = `<svg viewBox="0 0 360 52">
  <path d="M0 8Q180 56 360 8" fill="none" stroke="var(--cp-text-muted)" stroke-width="2"/>
  ${bulbs}</svg>`.repeat(4);

const snow = document.querySelector('#snow');
for (let i = 0; i < 64; i++) {
  const flake = document.createElement('i');
  flake.textContent = i % 4 ? '•' : '❄';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 14}px`;
  flake.style.animationDuration = `${10 + Math.random() * 18}s`;
  flake.style.animationDelay = `${-Math.random() * 28}s`;
  snow.append(flake);
}
