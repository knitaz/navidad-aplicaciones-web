/* Folleto navideño: escenario continuo, páginas dobles y hologramas 3D. */
const intro = document.getElementById('intro');
const bookShell = document.getElementById('bookShell');
const openButton = document.getElementById('openCard');
const spreads = [...document.querySelectorAll('.book-spread')];
const prevButton = document.getElementById('prevPage');
const nextButton = document.getElementById('nextPage');
const closeButton = document.getElementById('closeCard');
const returnButton = document.getElementById('returnCover');
const pageCounter = document.getElementById('pageCounter');
const openPrompt = document.getElementById('openPrompt');
const introHint = document.getElementById('introHint');
const padoruField = document.getElementById('padoruField');
const musicButton = document.getElementById('musicToggle');
const musicPlayer = document.getElementById('musicPlayer');
let spreadIndex = 0;
let opened = false;
let closedBack = false;
let padoruFrame = 0;

function makeSnow(container, amount) {
  for (let i = 0; i < amount; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = Math.random() > .72 ? '❄' : '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${3 + Math.random() * 10}px`;
    flake.style.opacity = `${.25 + Math.random() * .65}`;
    flake.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
    flake.style.animationDuration = `${7 + Math.random() * 13}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    container.appendChild(flake);
  }
}

function updateSpread() {
  spreads.forEach((spread, index) => {
    const active = index === spreadIndex;
    spread.classList.toggle('is-active', active);
    spread.setAttribute('aria-hidden', String(!active));
  });
  const first = spreadIndex * 2 + 1;
  pageCounter.textContent = `${String(first).padStart(2,'0')} — ${String(first + 1).padStart(2,'0')} / 06`;
  prevButton.disabled = spreadIndex === 0;
  nextButton.disabled = false;
  const last = spreadIndex === spreads.length - 1;
  nextButton.textContent = last ? '✦' : '❯';
  nextButton.setAttribute('aria-label', last ? 'Cerrar folleto' : 'Páginas siguientes');
  closeButton.hidden = !last;
}

const cardTable = document.getElementById('cardTable');
let turning = false;

/* 1) la tarjeta se acuesta, 2) se abre, 3) surgen los hologramas. */
function openBook() {
  if (opened) return;
  opened = true;
  turning = true;
  closedBack = false;
  intro.classList.add('book-is-open');
  openPrompt.classList.add('is-gone');
  introHint.classList.add('is-gone');
  startMusic();
  createPadoruBouncers();
  bookShell.classList.add('acostada');
  setTimeout(() => bookShell.classList.add('abierta'), 1000);
  setTimeout(() => { turning = false; updateSpread(); }, 2200);
}

/* Se apagan los hologramas, pasa la hoja y surgen los nuevos. */
function showSpread(next, direction) {
  if (turning || !opened || closedBack || next < 0 || next >= spreads.length || next === spreadIndex) return;
  turning = true;
  spreads[spreadIndex].classList.remove('is-active');
  const forward = direction > 0;
  const leaf = document.createElement('div');
  leaf.className = `leaf ${forward ? 'next' : 'prev'}`;
  leaf.innerHTML = `<div class="face ${forward ? 'r' : 'l'}"></div><div class="face back ${forward ? 'l' : 'r'}"></div>`;
  cardTable.appendChild(leaf);
  setTimeout(() => {
    leaf.remove();
    spreadIndex = next;
    turning = false;
    updateSpread();
  }, 1100);
}

function closeBook() {
  if (turning || !opened || closedBack) return;
  closedBack = true;
  spreads.forEach(s => s.classList.remove('is-active'));
  bookShell.classList.remove('acostada', 'abierta');
  bookShell.classList.add('final');
  closeButton.hidden = true;
  prevButton.disabled = true;
  nextButton.disabled = true;
  pageCounter.textContent = 'FIN · 2026';
}

function returnToFront() {
  // reinicia los Padoru para que vuelvan a moverse al reabrir
  cancelAnimationFrame(padoruFrame);
  padoruFrame = 0;
  padoruField.replaceChildren();
  closedBack = false;
  opened = false;
  spreadIndex = 0;
  bookShell.classList.remove('final');
  intro.classList.remove('book-is-open');
  openPrompt.classList.remove('is-gone');
  introHint.classList.remove('is-gone');
  closeButton.hidden = true;
  prevButton.disabled = true;
  nextButton.disabled = false;
  pageCounter.textContent = '01 — 02 / 06';
}

/* Los Padoru rebotan únicamente dentro del rectángulo del folleto. */
function createPadoruBouncers() {
  if (padoruField.childElementCount) return;
  const images = ['images/padoru-1.png','images/padoru-2.png','images/padoru-3.png','images/padoru-4.png','images/padoru-5.png'];
  const sprites = [];
  for (let i = 0; i < 12; i++) {
    const img = document.createElement('img');
    const size = 34 + Math.random() * 28;
    img.className = 'padoru-bouncer';
    img.src = images[i % images.length];
    img.alt = '';
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
    padoruField.appendChild(img);
    sprites.push({el:img,size,x:Math.random()*Math.max(1,padoruField.clientWidth-size),y:Math.random()*Math.max(1,padoruField.clientHeight-size),vx:(Math.random()<.5?-1:1)*(24+Math.random()*40),vy:(Math.random()<.5?-1:1)*(24+Math.random()*40)});
  }
  let last = 0;
  function animate(now) {
    if (!opened) { padoruFrame = 0; return; }
    const dt = last ? Math.min((now-last)/1000,.04) : 0;
    last = now;
    const w = padoruField.clientWidth, h = padoruField.clientHeight;
    sprites.forEach(p => {
      p.x += p.vx*dt; p.y += p.vy*dt;
      if (p.x <= 0 || p.x+p.size >= w) { p.vx *= -1; p.x = Math.max(0,Math.min(p.x,w-p.size)); }
      if (p.y <= 0 || p.y+p.size >= h) { p.vy *= -1; p.y = Math.max(0,Math.min(p.y,h-p.size)); }
      p.el.style.transform = `translate(${p.x}px,${p.y}px)`;
    });
    padoruFrame = requestAnimationFrame(animate);
  }
  padoruFrame = requestAnimationFrame(animate);
}

openButton.addEventListener('click', openBook);
prevButton.addEventListener('click', () => showSpread(spreadIndex-1,-1));
nextButton.addEventListener('click', () => spreadIndex === spreads.length-1 ? closeBook() : showSpread(spreadIndex+1,1));
closeButton.addEventListener('click', closeBook);
returnButton.addEventListener('click', returnToFront);
document.addEventListener('keydown', e => {
  if (!opened || closedBack) return;
  if (e.key === 'ArrowRight') spreadIndex === spreads.length-1 ? closeBook() : showSpread(spreadIndex+1,1);
  if (e.key === 'ArrowLeft') showSpread(spreadIndex-1,-1);
  if (e.key === 'Escape') closeBook();
});

let musicOn = false;
function updateMusicButton() {
  musicOn = !musicPlayer.paused;
  musicButton.innerHTML = musicOn ? '♫ <span>Silenciar música</span>' : '♫ <span>Activar música</span>';
  musicButton.setAttribute('aria-pressed', String(musicOn));
}
async function startMusic() {
  try { await musicPlayer.play(); } catch (error) { /* El navegador puede requerir otra interacción. */ }
  updateMusicButton();
}
musicButton.addEventListener('click', async () => {
  if (musicPlayer.paused) { try { await musicPlayer.play(); } catch (error) { console.warn('No se pudo reproducir el audio.',error); } }
  else musicPlayer.pause();
  updateMusicButton();
});
musicPlayer.addEventListener('play', updateMusicButton);
musicPlayer.addEventListener('pause', updateMusicButton);
document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
  img.classList.add('image-unavailable');
  if (img.id === 'groupPhoto') img.alt = 'Fotografía de la facultad no disponible';
}));
/* Cursor personalizado: funciona con imágenes grandes y abriendo el archivo directamente. */
function initCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return; // no en pantallas táctiles
  const cursor = new Image();
  cursor.className = 'cursor-img';
  cursor.alt = '';
  cursor.onload = () => {
    document.body.appendChild(cursor);
    document.documentElement.classList.add('custom-cursor');
    document.addEventListener('pointermove', e => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursor.classList.add('visible');
    });
    document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('visible'));
  };
  cursor.onerror = () => console.warn('No se encontró images/mouse.png');
  cursor.src = 'images/mouse.png';
}
initCursor();
makeSnow(document.getElementById('snowLayer'), 130);

/* Clic en cualquier parte: tercio izquierdo retrocede, el resto avanza. */
document.addEventListener('click', e => {
  if (!opened || closedBack || e.target.closest('button')) return;
  if (e.clientX < window.innerWidth / 3 && spreadIndex > 0) showSpread(spreadIndex - 1, -1);
  else if (spreadIndex === spreads.length - 1) closeBook();
  else showSpread(spreadIndex + 1, 1);
});