# Galería de tarjetas navideñas · Aplicaciones Web (FIS-EPN)

Sitio estático con las 16 tarjetas del reto, una galería (`index.html`) y un visor por tarjeta (`ver.html#id`) con botones de **Votar** y **Compartir**.

## 1. Crear la votación (Google Forms, 5 min)

1. Crea un formulario: «Reto navideño Aplicaciones Web: vota por la mejor tarjeta».
2. Una pregunta de **opción múltiple**, obligatoria, con estas opciones (cópialas tal cual, así funciona el voto preseleccionado):

```
Camila Caicedo · Navidad_EPN_2026.exe
Dayana Martínez · Un abrazo navideño para la FIS
Erick Cuichán · Navidad en la Poli
Erik Guerrero · Feliz Navidad, Aplicaciones Web 2026
Janeth Salazar · Feliz Navidad, Sistemas
Jarvin Ríos · Edificio 20, de noche
Joel Tinitana · Navidad Politécnica
José Andino · Feliz Navidad (Astro + Three.js)
Lenin Amangandi · El sobre cifrado
Marco Marcillo · Deploy navideño
Mateo Molina · Bola de nieve: GET /navidad → 200 OK
Mauricio Carrión · Enciende el espíritu navideño
Richard Tipantiza · Una sorpresa en la oscuridad
Rommel Rivera · 200 OK · Felices Fiestas
Sebastián Chicaiza · Navidad FIS EPN
Sebastián Pazmiño · Compila a la primera
```

3. Configuración › Respuestas: activa **Limitar a 1 respuesta** (exige iniciar sesión con Google y evita votos repetidos). Opcional: «Recopilar correos electrónicos: verificados».
4. Enviar › enlace › copia la URL (la larga, `https://docs.google.com/forms/d/e/.../viewform`).
5. ⋮ › **Obtener enlace prellenado** › marca cualquier opción › «Obtener enlace» › copia: verás `entry.123456789=...`. Ese `entry.123456789` es tu VOTO_ENTRY.
6. Abre `tarjetas.js` y llena:

```js
const VOTO_URL = 'https://docs.google.com/forms/d/e/XXXX/viewform';
const VOTO_ENTRY = 'entry.123456789';
const CIERRE = 'el 5 de enero de 2027 a las 23:59';
```

Los resultados se ven en la pestaña **Respuestas** del formulario (o en una hoja de cálculo).

## 2. Publicar el sitio

### Opción A · GitHub Pages (recomendada, gratis, URL estable)
1. github.com › New repository › nombre `navidad-aplicaciones-web` › **Public** › Create.
2. «uploading an existing file» › arrastra **todo el contenido** de esta carpeta (no la carpeta) › Commit.
3. Settings › Pages › Source: *Deploy from a branch* › Branch `main` / `(root)` › Save.
4. En 1–2 minutos queda en `https://TU_USUARIO.github.io/navidad-aplicaciones-web/`.

### Opción B · Netlify Drop (la más rápida)
1. Entra a `app.netlify.com/drop` (cuenta gratuita).
2. Arrastra esta carpeta completa. Te da una URL al instante; en Site settings puedes renombrarla (p. ej. `navidad-fis-epn.netlify.app`).

Para actualizar (por ejemplo, después de llenar `tarjetas.js`): en GitHub edita el archivo en la web; en Netlify vuelve a arrastrar la carpeta en Deploys.

## 3. Compartir

- Enlace general: `.../index.html`
- Enlace de cada estudiante (para que invite a su familia): `.../ver.html#camila-caicedo`, `.../ver.html#jarvin-rios`, etc. (el id está en `tarjetas.js`). El botón **Compartir** de cada tarjeta ya arma el mensaje para WhatsApp.

## Notas
- `tarjetas/jose-andino/` es la versión estática de un proyecto Astro: en GitHub Pages no carga los fondos ni la música, que dependen de funciones de Netlify. Si José tiene su versión en Netlify, puedes enlazar esa.
- `og:image` en `index.html` es relativa; para que WhatsApp/Facebook muestren la vista previa, cámbiala por la URL completa después de publicar.
