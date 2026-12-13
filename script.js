const choices = document.querySelector("#choices");
const reply = document.querySelector("#reply");
choices.hidden = false;
choices.addEventListener("click", (event) => {
  const choice = event.target.closest("button");
  if (!choice) return;
  for (const button of choices.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === choice));
  }
  reply.hidden = false;
  reply.textContent = choice.dataset.plan;
});

const notes = [
  "Hoje eu te mandaria um áudio só pra dizer que queria estar aí.",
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

const music = document.querySelector("#musica");
const player = music.querySelector("iframe");
document.querySelector(".sound").addEventListener("click", () => {
  music.open = true;
});
music.addEventListener("toggle", () => {
  if (music.open) {
    player.src = player.dataset.src;
    player.hidden = false;
  } else {
    player.hidden = true;
    player.removeAttribute("src");
  }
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
