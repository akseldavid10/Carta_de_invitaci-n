const portada = document.querySelector("#portada");
const lectura = document.querySelector("#lectura");
const abrir = document.querySelector("#abrir");
const carta = document.querySelector("#carta");
const aviso = document.querySelector("#aviso");
const id = new URLSearchParams(location.search).get("carta");
const ejemplo = id === null || id === "familia-martinez-meza";
const imagen = ejemplo ? "Carta 1.jpeg" : `/api/cartas?id=${encodeURIComponent(id)}`;
carta.src = imagen;
if (ejemplo) {
  carta.alt = "Invitación para la familia Martínez Meza. Celso Díaz y Andrea Morato se casan el 27 de marzo de 2027 a las 7:00 p. m. en Los Aperos de Miranda. Lluvia de sobres o regalos.";
}
document.querySelector("#saliente").src = imagen;

abrir.addEventListener("click", async () => {
  abrir.disabled = true;
  aviso.textContent = "Abriendo tu invitación…";
  try {
    await carta.decode();
  } catch {
    aviso.textContent = "No se pudo cargar esta carta. Comprueba el enlace y vuelve a intentarlo.";
    carta.src = imagen;
    abrir.disabled = false;
    return;
  }
  aviso.textContent = "";
  portada.classList.add("abriendo");
  const marco = document.querySelector(".marco");
  await Promise.allSettled(marco.getAnimations({ subtree: true }).map(animacion => animacion.finished));
  portada.hidden = true;
  lectura.hidden = false;
  lectura.querySelector("h1").focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

document.querySelector("#cerrar").addEventListener("click", () => {
  lectura.hidden = true;
  portada.hidden = false;
  portada.classList.remove("abriendo");
  abrir.disabled = false;
  abrir.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
