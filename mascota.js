// El Inge Hernán navideño: se asoma desde la esquina para invitar a votar.
(function () {
  const me = document.currentScript;
  const IZQ = me && me.dataset.lado === 'izquierda';
  const AUTO = !(me && me.dataset.burbuja === 'no');
  const REDES = 'https://linktr.ee/elingehernan';

  const css = `
  .ih-wrap{position:fixed;right:10px;bottom:0;z-index:50;display:flex;align-items:flex-end;gap:4px;pointer-events:none;font-family:Inter,system-ui,sans-serif}
  .ih-wrap *{box-sizing:border-box}
  .ih-izq{right:auto;left:10px;flex-direction:row-reverse}
  .ih-bubble{pointer-events:auto;position:relative;width:240px;background:#fffaf0;color:#14213d;border-radius:18px;padding:14px 16px 14px;margin-bottom:150px;box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;transform:translateY(10px) scale(.96);transition:opacity .35s,transform .35s}
  .ih-bubble::after{content:"";position:absolute;right:-9px;bottom:26px;border:10px solid transparent;border-left-color:#fffaf0;border-right:0}
  .ih-izq .ih-bubble::after{right:auto;left:-9px;border:10px solid transparent;border-right-color:#fffaf0;border-left:0}
  .ih-wrap.on .ih-bubble{opacity:1;transform:none;transition-delay:.5s}
  .ih-bubble p{margin:0 0 10px;font-size:15px;line-height:1.35;padding-right:14px}
  .ih-bubble b{color:#b42f23}
  .ih-btn{display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;border-radius:12px;font-weight:700;text-decoration:none;font-size:15px;text-align:center;padding:4px 10px}
  .ih-vote{background:#2f9e6e;color:#fff}
  .ih-vote[aria-disabled=true]{opacity:.5;pointer-events:none}
  .ih-redes{margin-top:8px;background:#14213d;color:#fffaf0;font-size:14px}
  .ih-close{position:absolute;top:4px;right:6px;width:30px;height:30px;border:0;background:transparent;font-size:20px;line-height:1;cursor:pointer;color:#4a5568}
  .ih-btn:focus-visible,.ih-close:focus-visible,.ih-guy:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
  .ih-guy{pointer-events:auto;display:block;border:0;padding:0;background:none;cursor:pointer;flex:none;transform:translateY(110%);transition:transform .7s cubic-bezier(.2,1.3,.4,1)}
  .ih-guy img{display:block;height:300px;width:auto;filter:drop-shadow(0 8px 12px rgba(0,0,0,.45))}
  .ih-wrap.on .ih-guy{transform:translateY(8px)}
  .ih-wrap.on .ih-guy img{animation:ih-saludo 4s ease-in-out 1.2s infinite;transform-origin:50% 100%}
  @keyframes ih-saludo{0%,72%,100%{transform:rotate(0)}78%{transform:rotate(-5deg)}86%{transform:rotate(4deg)}92%{transform:rotate(-2deg)}}
  .ih-izq .ih-guy img{scale:-1 1}
  @media (max-width:600px){.ih-guy img{height:190px}.ih-bubble{width:190px;margin-bottom:96px}.ih-bubble p{font-size:14px}.ih-btn{font-size:14px}}
  @media (prefers-reduced-motion:reduce){.ih-guy,.ih-bubble{transition:none}.ih-wrap.on .ih-guy img{animation:none}}
  `;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  const voto = (typeof VOTO_URL !== 'undefined' && VOTO_URL) ? VOTO_URL : '';
  const wrap = document.createElement('div');
  wrap.className = 'ih-wrap' + (IZQ ? ' ih-izq' : '');
  wrap.innerHTML = `
    <div class="ih-bubble" role="dialog" aria-label="Mensaje de El Inge Hernán">
      <button class="ih-close" type="button" aria-label="Cerrar mensaje">×</button>
      <p>¡Psst! 👀 Estoy espiando quién ya votó…<br><b>¿Ya elegiste tu tarjeta favorita?</b> 🎄</p>
      <a class="ih-btn ih-vote" ${voto ? `href="${voto}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>🗳️ Votar ahora</a>
      <a class="ih-btn ih-redes" href="${REDES}" target="_blank" rel="noopener">Sígueme: @elingehernan</a>
    </div>
    <button class="ih-guy" type="button" aria-label="El Inge Hernán: mostrar u ocultar el mensaje para votar">
      <img src="img/elingehernan.webp?v=3" alt="" width="600" height="913">
    </button>`;
  document.body.appendChild(wrap);

  const bubble = wrap.querySelector('.ih-bubble');
  let cerrado = false;
  try { cerrado = sessionStorage.getItem('ih-cerrado') === '1'; } catch (_) {}
  function ocultar() { bubble.hidden = true; try { sessionStorage.setItem('ih-cerrado', '1'); } catch (_) {} }

  setTimeout(() => { wrap.classList.add('on'); if (cerrado || !AUTO) bubble.hidden = true; }, 1800);
  wrap.querySelector('.ih-close').addEventListener('click', ocultar);
  wrap.querySelector('.ih-guy').addEventListener('click', () => { if (bubble.hidden) bubble.hidden = false; else ocultar(); });
})();
