// ===== Configuración (edita solo estas líneas) =====
// Enlace del formulario de votación (Google Forms). Déjalo vacío mientras no exista.
const VOTO_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc41QQXDsc4irXg5FgaJBFM-B50VtcJk-yhv2bRqsAJ2ekOqg/viewform';
// Para que cada botón "Votar" abra el formulario con la tarjeta ya marcada:
// en Google Forms › ⋮ › "Obtener enlace prellenado", copia el número de entry (p. ej. 'entry.123456789').
const VOTO_ENTRY = 'entry.1483643874';
// Fecha de cierre que se muestra en la página.
const CIERRE = 'el 5 de enero de 2027 a las 23:59';

// ===== Tarjetas (orden alfabético por nombre) =====
const TARJETAS = [
  { id: 'camila-caicedo',     autor: 'Camila Caicedo',     titulo: 'Navidad_EPN_2026.exe', ia: 'Gemini' },
  { id: 'dayana-martinez',    autor: 'Dayana Martínez',    titulo: 'Un abrazo navideño para la FIS', ia: '' },
  { id: 'erick-cuichan',      autor: 'Erick Cuichán',      titulo: 'Navidad en la Poli', ia: '' },
  { id: 'erik-guerrero',      autor: 'Erik Guerrero',      titulo: 'Feliz Navidad, Aplicaciones Web 2026', ia: 'Claude' },
  { id: 'janeth-salazar',     autor: 'Janeth Salazar',     titulo: 'Feliz Navidad, Sistemas', ia: '' },
  { id: 'jarvin-rios',        autor: 'Jarvin Ríos',        titulo: 'Edificio 20, de noche', ia: 'Claude' },
  { id: 'joel-tinitana',      autor: 'Joel Tinitana',      titulo: 'Navidad Politécnica', ia: 'ChatGPT' },
  { id: 'jose-andino',        autor: 'José Andino',        titulo: 'Feliz Navidad (Astro + Three.js)', ia: 'Claude' },
  { id: 'lenin-amangandi',    autor: 'Lenin Amangandi',    titulo: 'El sobre cifrado', ia: 'Claude' },
  { id: 'marco-marcillo',     autor: 'Marco Marcillo',     titulo: 'Deploy navideño', ia: '' },
  { id: 'mateo-molina',       autor: 'Mateo Molina',       titulo: 'Bola de nieve: GET /navidad → 200 OK', ia: 'Claude' },
  { id: 'mauricio-carrion',   autor: 'Mauricio Carrión',   titulo: 'Enciende el espíritu navideño', ia: 'Gemini + Antigravity' },
  { id: 'richard-tipantiza',  autor: 'Richard Tipantiza',  titulo: 'Una sorpresa en la oscuridad', ia: 'ChatGPT + Claude' },
  { id: 'rommel-rivera',      autor: 'Rommel Rivera',      titulo: '200 OK · Felices Fiestas', ia: 'Gemini' },
  { id: 'sebastian-chicaiza', autor: 'Sebastián Chicaiza', titulo: 'Navidad FIS EPN', ia: 'Gemini + ChatGPT' },
  { id: 'sebastian-pazmino',  autor: 'Sebastián Pazmiño',  titulo: 'Compila a la primera', ia: 'Gemini', imagen: true },
];

function enlaceVoto(t) {
  if (!VOTO_URL) return '';
  if (!VOTO_ENTRY) return VOTO_URL;
  const sep = VOTO_URL.includes('?') ? '&' : '?';
  return VOTO_URL + sep + 'usp=pp_url&' + VOTO_ENTRY + '=' + encodeURIComponent(t.autor + ' · ' + t.titulo);
}
