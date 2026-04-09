// ── Contador de namoro ───────────────────────────────────
const dataNamoro = new Date("2026-03-14T00:00:00");

function atualizarContador(){

const agora = new Date();

let anos = agora.getFullYear() - dataNamoro.getFullYear();
let meses = agora.getMonth() - dataNamoro.getMonth();
let dias = agora.getDate() - dataNamoro.getDate();

let horas = agora.getHours() - dataNamoro.getHours();
let minutos = agora.getMinutes() - dataNamoro.getMinutes();
let segundos = agora.getSeconds() - dataNamoro.getSeconds();

if(segundos < 0){
segundos += 60;
minutos--;
}

if(minutos < 0){
minutos += 60;
horas--;
}

if(horas < 0){
horas += 24;
dias--;
}

if(dias < 0){
const ultimoMes = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
dias += ultimoMes;
meses--;
}

if(meses < 0){
meses += 12;
anos--;
}

document.getElementById("anos").innerText = anos;
document.getElementById("meses").innerText = meses;
document.getElementById("dias").innerText = dias;
document.getElementById("horas").innerText = horas;
document.getElementById("minutos").innerText = minutos;
document.getElementById("segundos").innerText = segundos;

}

setInterval(atualizarContador,1000);
atualizarContador();

// ── Música: fallback para autoplay bloqueado ─────────────
// (o play principal está no botão "Começar" do index.html)
document.body.addEventListener("click", () => {
  const musica = document.getElementById("musica");
  if (musica && musica.paused) musica.play();
}, { once: true });

const cards = document.querySelectorAll(".gallery .video-card");

cards.forEach(card => {

card.addEventListener("touchstart", () => {

cards.forEach(c => c.classList.remove("active"));
card.classList.add("active");

});

});

function abrirCarta(){
const envelope = document.querySelector(".envelope");
envelope.classList.toggle("open");
}
