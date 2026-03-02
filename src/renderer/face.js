/**
 * renderer/face.js
 * Menggambar kepala (lingkaran), garis leher, mata dinamis, dan mulut dinamis.
 */

import { DRAW_CONFIG } from "../config.js";

/**
 * Menggambar seluruh wajah + leher.
 * @param {CanvasRenderingContext2D} ctx
 * @param {HTMLCanvasElement} canvas
 * @param {Array} face - Face landmarks dari MediaPipe.
 * @param {string} color
 * @param {{x,y}|null} neck - Titik tengah bahu untuk disambung ke bawah kepala.
 */
export function drawFace(ctx, canvas, face, color, neck = null) {
  if (!face) return;

  // --- Hitung geometri kepala ---
  const lFace = face[234]; // pipi kiri
  const rFace = face[454]; // pipi kanan
  const tFace = face[10]; // dahi
  const bFace = face[152]; // dagu

  const cx = ((lFace.x + rFace.x) / 2) * canvas.width;
  let cy = ((tFace.y + bFace.y) / 2) * canvas.height;
  const faceWidthPx = Math.abs(rFace.x - lFace.x) * canvas.width;
  const r = faceWidthPx * DRAW_CONFIG.headRadiusFactor;

  // Kepala selalu menempel ke badan — tepi bawah lingkaran = posisi neck
  // Hanya X yang mengikuti posisi wajah, Y dikunci ke neck
  if (neck) {
    cy = neck.y * canvas.height - r;
  }

  // --- Kepala: isi putih supaya tulang punggung tidak tembus ---
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.stroke();

  // Reset warna untuk fitur wajah
  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  // --- Mata dinamis ---
  _drawEye(ctx, canvas, face, 159, 159, 145, r); // mata kiri (pake 159 - top center)
  _drawEye(ctx, canvas, face, 386, 386, 374, r); // mata kanan (pake 386 - top center)

  // --- Mulut dinamis ---
  _drawMouth(ctx, canvas, face, r);
}

function _drawEye(ctx, canvas, face, centerIdx, topIdx, botIdx, headR) {
  const center = face[centerIdx];
  const top = face[topIdx];
  const bot = face[botIdx];

  const openness = Math.abs(bot.y - top.y) * canvas.height;
  const baseR = headR * 0.15;

  ctx.beginPath();
  if (openness < 5) {
    // Berkedip: garis horizontal
    ctx.moveTo(center.x * canvas.width - baseR, center.y * canvas.height);
    ctx.lineTo(center.x * canvas.width + baseR, center.y * canvas.height);
    ctx.stroke();
  } else {
    // Terbuka: oval
    ctx.ellipse(
      center.x * canvas.width,
      center.y * canvas.height,
      baseR,
      Math.max(baseR * 0.2, openness * 1.5),
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
}

function _drawMouth(ctx, canvas, face, headR) {
  const mL = face[61]; // sudut kiri mulut
  const mR = face[291]; // sudut kanan mulut
  const uL = face[13]; // bibir atas
  const lL = face[14]; // bibir bawah

  const openness = Math.abs(lL.y - uL.y) * canvas.height;

  ctx.beginPath();
  if (openness > 10) {
    // Mulut terbuka
    ctx.moveTo(mL.x * canvas.width, mL.y * canvas.height);
    ctx.quadraticCurveTo(
      uL.x * canvas.width,
      uL.y * canvas.height,
      mR.x * canvas.width,
      mR.y * canvas.height,
    );
    ctx.quadraticCurveTo(
      lL.x * canvas.width,
      lL.y * canvas.height,
      mL.x * canvas.width,
      mL.y * canvas.height,
    );
    ctx.fill();
  } else {
    // Mulut tertutup: senyum
    ctx.moveTo(mL.x * canvas.width, mL.y * canvas.height);
    const ctrlX = ((uL.x + lL.x) / 2) * canvas.width;
    const ctrlY = ((uL.y + lL.y) / 2) * canvas.height + headR * 0.3;
    ctx.quadraticCurveTo(
      ctrlX,
      ctrlY,
      mR.x * canvas.width,
      mR.y * canvas.height,
    );
    ctx.stroke();
  }
}
