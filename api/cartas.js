import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { get, put } from "@vercel/blob";

const limite = 4 * 1024 * 1024;
const formatoId = /^[a-z0-9-]{1,48}-[a-f0-9]{32}$/;
const hash = texto => createHash("sha256").update(texto).digest();
const error = (mensaje, status) => Response.json({ mensaje }, { status });

export async function POST(request) {
  const clave = process.env.CLAVE_INVITACIONES;
  if (!clave) return error("Configura CLAVE_INVITACIONES en Vercel.", 503);
  const autorizacion = request.headers.get("Authorization") || "";
  if (!timingSafeEqual(hash(autorizacion), hash(`Bearer ${encodeURIComponent(clave)}`))) {
    return error("La clave de administración es incorrecta.", 401);
  }

  const familia = new URL(request.url).searchParams.get("familia") || "";
  const nombre = familia.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").slice(0, 48).replace(/^-|-$/g, "");
  if (!nombre) return error("Escribe un nombre de familia con letras o números.", 400);
  if (Number(request.headers.get("content-length")) > limite) return error("La carta supera los 4 MB.", 413);
  const bytes = Buffer.from(await request.arrayBuffer());
  if (bytes.length > limite) return error("La carta supera los 4 MB.", 413);
  let tipo;
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") tipo = "image/jpeg";
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") tipo = "image/png";
  if (!tipo) return error("Elige una imagen JPG o PNG.", 415);

  const id = `${nombre}-${randomUUID().replaceAll("-", "")}`;
  try {
    await put(`cartas/${id}`, bytes, { access: "private", contentType: tipo, addRandomSuffix: false });
    return Response.json({ id }, { status: 201 });
  } catch {
    return error("No se pudo guardar la carta. Comprueba la conexión con el almacén privado de Vercel Blob.", 503);
  }
}

export async function GET(request) {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!formatoId.test(id)) return error("Enlace de invitación no válido.", 404);
  try {
    const carta = await get(`cartas/${id}`, { access: "private" });
    if (!carta) return error("No se encontró esta carta.", 404);
    return new Response(carta.stream, {
      headers: {
        "Content-Type": carta.blob.contentType,
        "Cache-Control": "private, max-age=86400",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return error("La carta no está disponible en este momento.", 503);
  }
}
