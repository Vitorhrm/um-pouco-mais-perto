const notes = [
  "Se beijo coubesse em áudio, eu já teria lotado seu WhatsApp.",
  "Gosto quando a gente começa falando de uma coisa e, meia hora depois, nem lembra como o assunto começou.",
  "Na próxima vez que a gente se vir, guarda uns minutos a mais pro abraço.",
  "Se o dia estiver corrido, fica só o recado que eu queria te dar mesmo assim. Pensei em você."
];
const draw = document.querySelector("#draw");
const note = document.querySelector("#note");
let noteIndex = 0;
draw.hidden = false;
draw.addEventListener("click", () => {
  note.textContent = notes[noteIndex];
  noteIndex = (noteIndex + 1) % notes.length;
  draw.textContent = "Tirar outro bilhete";
});

const track = document.querySelector("#track");
const playSurprise = document.querySelector("#play-surprise");
const dedication = document.querySelector("#music-dedication");
const musicStatus = document.querySelector("#music-status");
const discPlayer = document.querySelector("#disc-player");
const discPlay = document.querySelector("#disc-play");
const position = document.querySelector("#disc-position");
const elapsed = document.querySelector("#disc-elapsed");
const total = document.querySelector("#disc-total");

function timeLabel(seconds) {
  const wholeSeconds = Math.floor(seconds);
  return Math.floor(wholeSeconds / 60) + ":" + String(wholeSeconds % 60).padStart(2, "0");
}

function updatePosition() {
  const hasDuration = Number.isFinite(track.duration) && track.duration > 0;
  elapsed.textContent = timeLabel(track.currentTime);
  total.textContent = hasDuration ? timeLabel(track.duration) : "–:––";
  position.disabled = !hasDuration;
  if (hasDuration) {
    position.max = track.duration;
    position.value = track.currentTime;
    position.style.setProperty("--played", (track.currentTime / track.duration * 100) + "%");
    position.setAttribute("aria-valuetext", elapsed.textContent + " de " + total.textContent);
  }
}

async function toggleMusic() {
  dedication.hidden = false;
  if (!track.paused) {
    track.pause();
    return;
  }
  try {
    musicStatus.textContent = "";
    await track.play();
  } catch {
    musicStatus.textContent = "A música não começou. Tente tocar novamente.";
  }
}

playSurprise.hidden = false;
discPlayer.hidden = false;
track.hidden = true;
playSurprise.addEventListener("click", toggleMusic);
discPlay.addEventListener("click", toggleMusic);

position.addEventListener("input", () => {
  track.currentTime = Number(position.value);
  updatePosition();
});
for (const event of ["loadedmetadata", "durationchange", "timeupdate", "seeked"]) {
  track.addEventListener(event, updatePosition);
}

track.addEventListener("playing", () => {
  dedication.hidden = false;
  musicStatus.textContent = "";
  playSurprise.textContent = "Pausar a música";
  discPlay.firstElementChild.textContent = "Ⅱ";
  discPlay.setAttribute("aria-label", "Pausar Dandelions");
  document.body.classList.add("is-playing");
});

for (const event of ["pause", "ended"]) {
  track.addEventListener(event, () => {
    playSurprise.textContent = event === "ended" ? "Ouvir de novo" : "Continuar ouvindo";
    discPlay.firstElementChild.textContent = "▶";
    discPlay.setAttribute("aria-label", "Tocar Dandelions");
    document.body.classList.remove("is-playing");
  });
}
track.addEventListener("error", () => {
  musicStatus.textContent = "A música não carregou. Atualize a página e tente novamente.";
});

const wishes = [...document.querySelectorAll("#wishes li")];
const wish = document.querySelector("#wish");
let revealed = 0;
for (const item of wishes) item.hidden = true;
wish.hidden = false;
wish.addEventListener("click", () => {
  wishes[revealed].hidden = false;
  revealed += 1;
  wish.textContent = revealed === wishes.length ? "Todos os pedidos" : "Descobrir outro pedido";
  wish.disabled = revealed === wishes.length;
});

const letter = document.querySelector("#carta");
if (location.hash !== "#carta") letter.open = false;
document.querySelector("#open-letter").addEventListener("click", () => {
  letter.open = true;
  letter.querySelector("summary").focus({ preventScroll: true });
});

const photoLink = document.querySelector(".photo-link");
const photoDialog = document.querySelector("#photo-dialog");
if (typeof photoDialog.showModal === "function") {
  photoLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    photoDialog.querySelector("img").src = photoLink.href;
    photoDialog.showModal();
    event.preventDefault();
  });
  photoDialog.addEventListener("close", () => photoLink.focus());
}
