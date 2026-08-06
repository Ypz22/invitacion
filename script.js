const invitacion = {
  titulo: "Invitacion de futbol",
  mensaje: "Estas invitado a jugar un partido con la banda. Trae ganas, agua y tus mejores jugadas.",
  fecha: "Viernes",
  hora: "10:00 AM",
  lugar: "La Candelaria",
  mensajeAceptar: "Confirmado. Te esperamos en la cancha.",
  mensajeRechazar: "Queda pendiente para la proxima.",
};

const openLetter = document.querySelector("#openLetter");
const invitation = document.querySelector("#invitation");
const title = document.querySelector("#title");
const message = document.querySelector("#message");
const dateText = document.querySelector("#dateText");
const timeText = document.querySelector("#timeText");
const placeText = document.querySelector("#placeText");
const acceptBtn = document.querySelector("#acceptBtn");
const rejectBtn = document.querySelector("#rejectBtn");
const responseText = document.querySelector("#responseText");
const inviteShell = document.querySelector(".invite-shell");

function renderInvitation() {
  title.textContent = invitacion.titulo;
  message.textContent = invitacion.mensaje;
  dateText.textContent = invitacion.fecha;
  timeText.textContent = invitacion.hora;
  placeText.textContent = invitacion.lugar;
}

function showInvitation() {
  inviteShell.classList.add("launching");
  openLetter.classList.add("opened");

  window.setTimeout(() => {
    openLetter.classList.add("hidden");
    invitation.classList.remove("hidden");
  }, 920);
}

function setResponse(text) {
  responseText.textContent = text;
}

renderInvitation();

openLetter.addEventListener("click", showInvitation);
acceptBtn.addEventListener("click", () => setResponse(invitacion.mensajeAceptar));
rejectBtn.addEventListener("click", () => setResponse(invitacion.mensajeRechazar));
