// El Inge Hernán navideño: se asoma desde la esquina para invitar a votar.
(function () {
  const me = document.currentScript;
  const IZQ = me && me.dataset.lado === 'izquierda';
  const AUTO = !(me && me.dataset.burbuja === 'no');
  const REDES = [
    { nombre: 'Instagram', url: 'https://www.instagram.com/elingehernan', icono: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.2 4.2-.2zM12 2c-2.7 0-3.1 0-4.2.1C4.2 2.2 2.2 4.2 2.1 7.8 2 8.9 2 9.3 2 12s0 3.1.1 4.2c.1 3.6 2.1 5.6 5.7 5.7 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c3.6-.1 5.6-2.1 5.7-5.7.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.1-3.6-2.1-5.6-5.7-5.7C15.1 2 14.7 2 12 2z"/>' },
    { nombre: 'TikTok', url: 'https://www.tiktok.com/@elingehernan', icono: '<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z"/>' },
    { nombre: 'YouTube', url: 'https://www.youtube.com/@elingehernan', icono: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>' },
    { nombre: 'Facebook', url: 'https://www.facebook.com/elingehernan', icono: '<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/>' },
  ];

  const css = `
  .ih-wrap{position:fixed;right:12px;bottom:0;z-index:50;display:flex;align-items:flex-end;gap:8px;pointer-events:none;font-family:Inter,system-ui,sans-serif}
  .ih-wrap *{box-sizing:border-box}
  .ih-bubble{pointer-events:auto;position:relative;max-width:250px;background:#fffaf0;color:#14213d;border-radius:18px;padding:14px 16px 12px;margin-bottom:120px;box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;transform:translateY(10px) scale(.96);transition:opacity .35s,transform .35s}
  .ih-bubble::after{content:"";position:absolute;right:-9px;bottom:22px;border:10px solid transparent;border-left-color:#fffaf0;border-right:0}
  .ih-wrap.on .ih-bubble{opacity:1;transform:none;transition-delay:.45s}
  .ih-bubble p{margin:0 0 10px;font-size:15px;line-height:1.35}
  .ih-bubble b{color:#b42f23}
  .ih-vote{display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;border-radius:12px;background:#2f9e6e;color:#fff;font-weight:700;text-decoration:none;font-size:15px}
  .ih-vote[aria-disabled=true]{opacity:.5;pointer-events:none}
  .ih-social{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:10px;font-size:13px;color:#4a5568}.ih-social span{width:100%}
  .ih-social a{display:inline-flex;width:32px;height:32px;align-items:center;justify-content:center;border-radius:50%;background:#14213d;color:#fffaf0}
  .ih-social svg{width:17px;height:17px;fill:currentColor}
  .ih-close{position:absolute;top:4px;right:6px;width:30px;height:30px;border:0;background:transparent;font-size:20px;line-height:1;cursor:pointer;color:#4a5568}
  .ih-vote:focus-visible,.ih-social a:focus-visible,.ih-close:focus-visible,.ih-peek:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
  .ih-peek{pointer-events:auto;position:relative;width:210px;height:300px;overflow:hidden;border:0;padding:0;background:none;cursor:pointer;flex:none}
  .ih-guy{position:absolute;left:14px;top:62px;width:170px;transform:translateY(300px) rotate(-6deg);transform-origin:50% 100%;transition:transform .6s cubic-bezier(.2,1.4,.4,1)}
  .ih-wrap.on .ih-guy{transform:translateY(0) rotate(-6deg)}
  .ih-guy img{width:170px;display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}
  .ih-hat{position:absolute;left:18px;top:-46px;width:150px;transform:rotate(-14deg)}
  .ih-wave{animation:ih-wave 3.2s ease-in-out infinite}
  @keyframes ih-wave{0%,70%,100%{transform:translateY(0) rotate(-6deg)}78%{transform:translateY(-6px) rotate(-1deg)}86%{transform:translateY(-2px) rotate(-9deg)}}
  @media (max-width:600px){.ih-peek{width:150px;height:215px}.ih-guy{left:10px;top:44px}.ih-guy,.ih-guy img{width:120px}.ih-hat{left:12px;top:-33px;width:106px}.ih-bubble{max-width:190px;margin-bottom:96px;margin-right:-24px}.ih-bubble p{font-size:14px}}
  .ih-izq{right:auto;left:12px;flex-direction:row-reverse}.ih-izq .ih-bubble::after{right:auto;left:-9px;border-left-color:transparent;border-right:10px solid #fffaf0;border-left:0}.ih-izq .ih-guy{transform:translateY(300px) rotate(6deg)}.ih-izq.on .ih-guy{transform:translateY(0) rotate(6deg)}
  @media (prefers-reduced-motion:reduce){.ih-guy,.ih-bubble{transition:none}.ih-wave{animation:none}}
  `;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  const hat = `<svg class="ih-hat" viewBox="0 0 160 110" aria-hidden="true">
    <path d="M18 86 C30 40 70 8 112 10 C134 12 146 30 150 52 C138 40 124 36 112 40 C96 46 88 66 86 86 Z" fill="#c8312a"/>
    <path d="M86 86 C88 66 96 46 112 40 C124 36 138 40 150 52 C146 34 132 22 116 22 C98 24 90 50 86 86Z" fill="#a62520" opacity=".6"/>
    <circle cx="150" cy="54" r="12" fill="#fbf7ef"/>
    <rect x="6" y="78" width="106" height="24" rx="12" fill="#fbf7ef"/>
  </svg>`;

  const voto = (typeof VOTO_URL !== 'undefined' && VOTO_URL) ? VOTO_URL : '';
  const wrap = document.createElement('div');
  wrap.className = 'ih-wrap' + (IZQ ? ' ih-izq' : '');
  wrap.innerHTML = `
    <div class="ih-bubble" role="dialog" aria-label="Mensaje de El Inge Hernán">
      <button class="ih-close" type="button" aria-label="Cerrar mensaje">×</button>
      <p>¡Psst! 👀 Estoy espiando quién ya votó…<br><b>¿Ya elegiste tu tarjeta favorita?</b> 🎄</p>
      <a class="ih-vote" ${voto ? `href="${voto}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>🗳️ Votar ahora</a>
      <div class="ih-social"><span>Sígueme: @elingehernan</span></div>
    </div>
    <button class="ih-peek" type="button" aria-label="El Inge Hernán: mostrar u ocultar el mensaje para votar">
      <span class="ih-guy">${hat}<img src="img/elingehernan.webp" alt="" width="170" height="464"></span>
    </button>`;
  const social = wrap.querySelector('.ih-social');
  REDES.forEach((r) => {
    const a = document.createElement('a');
    a.href = r.url; a.target = '_blank'; a.rel = 'noopener'; a.title = r.nombre;
    a.setAttribute('aria-label', 'El Inge Hernán en ' + r.nombre);
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${r.icono}</svg>`;
    social.appendChild(a);
  });
  // El hat va dentro del muñeco, encima de la cabeza
  const guy = wrap.querySelector('.ih-guy');
  guy.appendChild(guy.querySelector('.ih-hat'));

  document.body.appendChild(wrap);
  const bubble = wrap.querySelector('.ih-bubble');
  let cerrado = false;
  try { cerrado = sessionStorage.getItem('ih-cerrado') === '1'; } catch (_) {}

  function mostrar() { wrap.classList.add('on'); bubble.hidden = false; setTimeout(() => guy.classList.add('ih-wave'), 700); }
  function ocultarBurbuja() { bubble.hidden = true; try { sessionStorage.setItem('ih-cerrado', '1'); } catch (_) {} }

  setTimeout(() => { wrap.classList.add('on'); if (cerrado || !AUTO) bubble.hidden = true; else mostrar(); setTimeout(() => guy.classList.add('ih-wave'), 700); }, 1800);
  wrap.querySelector('.ih-close').addEventListener('click', ocultarBurbuja);
  wrap.querySelector('.ih-peek').addEventListener('click', () => { if (bubble.hidden) { bubble.hidden = false; } else { ocultarBurbuja(); } });
})();
