const NOMBRE = "Lenin A."; // Firma de la tarjeta
const LLAVE = "feliznavidad123";
const $ = id => document.getElementById(id);

if (NOMBRE) $("nombre").textContent = "Con cariño, " + NOMBRE;

// Luces y nieve
for (let i = 0; i < 22; i++) $("luces").appendChild(document.createElement("b"));
for (let i = 0; i < 45; i++) {
  const copo = document.createElement("span");
  copo.textContent = "❄";
  copo.style.cssText = `left:${Math.random() * 100}vw;font-size:${8 + Math.random() * 14}px;
    opacity:${0.3 + Math.random() * 0.6};animation-duration:${6 + Math.random() * 9}s;animation-delay:-${Math.random() * 12}s`;
  $("nieve").appendChild(copo);
}

// Zona para rascar
const lienzo = $("lienzo"), ctx = lienzo.getContext("2d");
let rascando = false;

function cubrir() {
  lienzo.classList.remove("listo");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#aab2bd";
  ctx.fillRect(0, 0, lienzo.width, lienzo.height);
  ctx.fillStyle = "#333";
  ctx.font = "bold 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText("✨ RASCA AQUÍ ✨", lienzo.width / 2, lienzo.height / 2 + 8);
}

function revelar() {
  lienzo.classList.add("listo");
  $("irTerminal").hidden = false;
  $("pista").textContent = "¡Encontraste la llave! Memorízala.";
}

function rascar(e) {
  if (!rascando) return;
  // offsetX/Y respetan el giro 3D del sobre
  const x = e.offsetX * lienzo.width / lienzo.clientWidth;
  const y = e.offsetY * lienzo.height / lienzo.clientHeight;
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.fill();

  const datos = ctx.getImageData(0, 0, lienzo.width, lienzo.height).data;
  let borrados = 0;
  for (let i = 3; i < datos.length; i += 4) if (datos[i] === 0) borrados++;
  if (borrados / (datos.length / 4) > 0.45) revelar();
}

lienzo.addEventListener("pointerdown", e => { rascando = true; lienzo.setPointerCapture(e.pointerId); rascar(e); });
lienzo.addEventListener("pointermove", rascar);
lienzo.addEventListener("pointerup", () => rascando = false);
lienzo.addEventListener("pointercancel", () => rascando = false);
lienzo.addEventListener("keydown", e => { if (e.key === "Enter") revelar(); });

// Cambio de escenas
function mostrar(id) {
  const actual = document.querySelector(".escena.activa");
  actual.classList.add("salir");
  setTimeout(() => {
    actual.classList.remove("activa", "salir");
    $(id).classList.add("activa");
    if (id === "escenaTerminal") $("clave").focus({ preventScroll: true });
  }, 600);
}

$("frente").addEventListener("click", () => {
  $("sobre").classList.add("girado");
  $("pista").textContent = "Está cerrado con llave... revisa atrás.";
});

$("irTerminal").addEventListener("click", () => {
  $("pista").textContent = "Escribe la llave y presiona Enter.";
  mostrar("escenaTerminal");
});

function escribir(texto, clase) {
  const p = document.createElement("p");
  p.textContent = texto;
  if (clase) p.className = clase;
  $("salida").appendChild(p);
}

$("formulario").addEventListener("submit", e => {
  e.preventDefault();
  const intento = $("clave").value;
  escribir("$ llave: " + intento);
  if (intento.toLowerCase().replace(/\s/g, "") === LLAVE) {
    $("formulario").hidden = true;
    escribir("200 OK: llave correcta. Descifrando carta...");
    setTimeout(() => { $("pista").textContent = "Acceso concedido 🎄"; mostrar("escenaCarta"); }, 1400);
  } else {
    escribir("403 Forbidden: llave incorrecta. Pista: está detrás del sobre.", "error");
    $("clave").value = "";
  }
});

$("reiniciar").addEventListener("click", () => location.reload());

cubrir();
