/**
 * renderer/body.js
 * Menggambar rangka tubuh sederhana:
 * kepala — leher — bahu(crossbar) — tangan | tulang punggung — kaki
 */

function drawLine(ctx, canvas, start, end) {
  if (!start || !end) return;
  ctx.beginPath();
  ctx.moveTo(start.x * canvas.width, start.y * canvas.height);
  ctx.lineTo(end.x * canvas.width, end.y * canvas.height);
  ctx.stroke();
}

/**
 * Menggambar seluruh rangka tubuh.
 * @returns {{x,y}} neck - titik tengah bahu, untuk disambung ke kepala.
 */
export function drawBody(ctx, canvas, pose) {
  if (!pose) return null;

  const lShoulder = pose[11];
  const rShoulder = pose[12];
  const lHip = pose[23];
  const rHip = pose[24];

  // Titik tengah bahu (neck) dan pinggul (pelvis)
  const neck = {
    x: (lShoulder.x + rShoulder.x) / 2,
    y: (lShoulder.y + rShoulder.y) / 2,
  };
  const pelvis = {
    x: (lHip.x + rHip.x) / 2,
    y: (lHip.y + rHip.y) / 2,
  };

  // Tulang punggung
  drawLine(ctx, canvas, neck, pelvis);

  // Garis bahu (crossbar) — menghubungkan bahu kiri-kanan
  drawLine(ctx, canvas, lShoulder, rShoulder);

  // Tangan: bahu → siku → pergelangan
  drawLine(ctx, canvas, lShoulder, pose[13]);
  drawLine(ctx, canvas, pose[13], pose[15]);
  drawLine(ctx, canvas, rShoulder, pose[14]);
  drawLine(ctx, canvas, pose[14], pose[16]);

  // Kaki: panggul → lutut → pergelangan kaki
  drawLine(ctx, canvas, pelvis, pose[25]);
  drawLine(ctx, canvas, pose[25], pose[27]);
  drawLine(ctx, canvas, pelvis, pose[26]);
  drawLine(ctx, canvas, pose[26], pose[28]);

  return neck;
}
