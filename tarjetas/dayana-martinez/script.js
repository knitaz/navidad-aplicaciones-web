'use strict';
const $ = (selector) => document.querySelector(selector);
const open = $('#open'), close = $('#close'), layer = $('#messageLayer');
const status = $('#status'), menu = $('#exportMenu'), secret = $('#secret');
function showMessage(show) {
  layer.setAttribute('visibility', show ? 'visible' : 'hidden');
  open.hidden = show; close.hidden = !show;
  (show ? close : open).focus();
}
open.addEventListener('click', () => showMessage(true));
close.addEventListener('click', () => showMessage(false));
secret.addEventListener('click', () => {
  menu.hidden = !menu.hidden; secret.setAttribute('aria-expanded', String(!menu.hidden));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) { menu.hidden = true; secret.setAttribute('aria-expanded', 'false'); secret.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.tools') && !menu.hidden) { menu.hidden = true; secret.setAttribute('aria-expanded', 'false'); }
});

// Un fragmento de Jingle Bells (melodía tradicional de dominio público), sintetizado localmente.
// Cada pareja contiene frecuencia y duración en tiempos; 0 representa un silencio.
const E=329.63, G=392, C=261.63, D=293.66, F=349.23;
const melody = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2]];
let audio, musicPlaying=false, timer, noteIndex=0, activeSounds=[];
function playNote(){
  if(!musicPlaying) return;
  const [freq,beats]=melody[noteIndex], duration=beats*.29, now=audio.currentTime;
  // Dos osciladores suaves dan un color similar a una cajita musical.
  if(freq){
    const gain=audio.createGain(); gain.gain.setValueAtTime(.0001,now); gain.gain.exponentialRampToValueAtTime(.095,now+.015); gain.gain.exponentialRampToValueAtTime(.0001,now+duration*.9); gain.connect(audio.destination);
    for(const [factor,level] of [[1,1],[2,.18]]){const oscillator=audio.createOscillator(), voice=audio.createGain();oscillator.type='sine';oscillator.frequency.value=freq*factor;voice.gain.value=level;oscillator.connect(voice);voice.connect(gain);oscillator.start(now);oscillator.stop(now+duration);activeSounds.push(oscillator);oscillator.onended=()=>{activeSounds=activeSounds.filter(item=>item!==oscillator)};}
  }
  noteIndex=(noteIndex+1)%melody.length; timer=setTimeout(playNote,duration*1000);
}
$('#music').addEventListener('click',async()=>{
  if(musicPlaying){musicPlaying=false;clearTimeout(timer);activeSounds.forEach(o=>{try{o.stop()}catch{}});activeSounds=[];$('#music').setAttribute('aria-pressed','false');$('#music span').textContent='Activar música';return;}
  try{const AudioCtor=window.AudioContext||window.webkitAudioContext;if(!AudioCtor) throw new Error('Audio no disponible');audio ||= new AudioCtor();await audio.resume();musicPlaying=true;$('#music').setAttribute('aria-pressed','true');$('#music span').textContent='Pausar música';playNote();}catch{status.textContent='Tu navegador no pudo reproducir la música.';}
});

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<22;i++){const f=document.createElement('span');f.className='flake';f.textContent=i%3?'·':'✻';f.style.left=`${Math.random()*100}%`;f.style.fontSize=`${8+Math.random()*10}px`;f.style.animationDuration=`${10+Math.random()*10}s`;f.style.animationDelay=`${-Math.random()*20}s`;$('.snow').appendChild(f);}}

// SVG autónomo se convierte a una imagen PNG local, sin servicios externos.
$('#png').addEventListener('click',()=>{
  const svg=$('#art').cloneNode(true);svg.setAttribute('width','1180');svg.setAttribute('height','1380');
  // Incrustar la ilustración evita referencias externas al convertir el SVG en PNG.
  svg.querySelector('#escenaNavidena').setAttribute('href', window.ESCENA_NAVIDAD);
  const source=new XMLSerializer().serializeToString(svg), url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}));
  const image=new Image();image.onload=()=>{const canvas=document.createElement('canvas');canvas.width=1180;canvas.height=1380;canvas.getContext('2d').drawImage(image,0,0);URL.revokeObjectURL(url);canvas.toBlob(blob=>{if(!blob){status.textContent='No se pudo crear la imagen.';return;}const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Tarjeta_Navidad_FIS.png';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000);status.textContent='Imagen guardada. La imagen es estática.';},'image/png');};
  image.onerror=()=>{URL.revokeObjectURL(url);status.textContent='No se pudo crear la imagen en este navegador.';};image.src=url;
});
$('#pdf').addEventListener('click',()=>{status.textContent='En la ventana de impresión, elige «Guardar como PDF».';window.print();});

// El navegador solicita al usuario elegir la pestaña o pantalla que desea grabar.
let recorder, recordingStream, chunks=[];
const videoBtn=$('#video');
function stopRecording(){if(recorder && recorder.state!=='inactive')recorder.stop();}
videoBtn.addEventListener('click',async()=>{
  if(recorder && recorder.state==='recording'){stopRecording();return;}
  if(!navigator.mediaDevices?.getDisplayMedia || !window.MediaRecorder){status.textContent='Tu navegador no permite grabar la pantalla. Prueba en Chrome o Edge.';return;}
  try{
    recordingStream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true});
    chunks=[];recorder=new MediaRecorder(recordingStream);recorder.ondataavailable=e=>{if(e.data.size) chunks.push(e.data)};
    recorder.onstop=()=>{recordingStream.getTracks().forEach(track=>track.stop());if(chunks.length){const blob=new Blob(chunks,{type:recorder.mimeType||'video/webm'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Tarjeta_Navidad_FIS.webm';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000);status.textContent='Video guardado. Para tener música, comparte también el audio de la pestaña.';}videoBtn.textContent='● Grabar video';};
    recordingStream.getVideoTracks()[0].addEventListener('ended',stopRecording);recorder.start();videoBtn.textContent='■ Detener grabación';status.textContent='Grabando: interactúa con la tarjeta y luego detén la grabación desde los tres puntos.';menu.hidden=true;secret.setAttribute('aria-expanded','false');
  }catch(error){status.textContent=error.name==='NotAllowedError'?'Se canceló la grabación.':'No se pudo iniciar la grabación en este navegador.';}
});
