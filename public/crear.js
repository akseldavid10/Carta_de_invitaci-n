const form = document.querySelector("#formulario");
const estado = document.querySelector("#estado");
const resultado = document.querySelector("#resultado");
const enlace = document.querySelector("#enlace");

form.addEventListener("input", () => {
  resultado.hidden = true;
  estado.textContent = "";
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  resultado.hidden = true;
  const imagen = form.elements.imagen.files[0];
  if (imagen.size > 4 * 1024 * 1024) {
    estado.textContent = "La imagen supera los 4 MB. Elige una versión más pequeña.";
    return;
  }
  const familia = form.elements.familia.value.trim();
  const campos = form.querySelector("fieldset");
  campos.disabled = true;
  estado.textContent = "Guardando la carta…";
  try {
    const respuesta = await fetch(`/api/cartas?familia=${encodeURIComponent(familia)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${encodeURIComponent(form.elements.clave.value)}` },
      body: imagen
    });
    const datos = await respuesta.json();
    if (!respuesta.ok) {
      estado.textContent = datos.mensaje || "No se pudo crear el enlace.";
      return;
    }
    const url = new URL("/", location.origin);
    url.searchParams.set("carta", datos.id);
    enlace.value = url.href;
    document.querySelector("#probar").href = url.href;
    estado.textContent = `Invitación lista para ${familia}.`;
    resultado.hidden = false;
  } catch {
    estado.textContent = "No se pudo conectar. Para subir cartas, abre esta página desde tu proyecto en Vercel.";
  } finally {
    campos.disabled = false;
  }
});

document.querySelector("#copiar").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(enlace.value);
    estado.textContent = "Enlace copiado.";
  } catch {
    enlace.select();
    estado.textContent = "Seleccionamos el enlace para que puedas copiarlo.";
  }
});
