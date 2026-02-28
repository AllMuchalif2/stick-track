/**
 * tracker.js
 * Bertanggung jawab untuk setup MediaPipe Holistic tracker.
 */

import { MODEL_CONFIG, CAMERA_CONFIG } from "./config.js";

/**
 * Membuat dan mengkonfigurasi instance Holistic tracker.
 * @param {Function} onResultsCallback - Dipanggil setiap kali ada hasil pelacakan baru.
 * @returns {window.Holistic} Instance holistic yang sudah dikonfigurasi.
 */
export function createTracker(onResultsCallback) {
  const tracker = new window.Holistic({
    locateFile: (file) =>
      `https://cdn.jsdelivr.net/npm/@mediapipe/holistic/${file}`,
  });

  tracker.setOptions(MODEL_CONFIG);
  tracker.onResults(onResultsCallback);

  return tracker;
}

/**
 * Membuat instance Camera dan langsung menjalankannya.
 * @param {HTMLVideoElement} videoElement
 * @param {window.Holistic} tracker
 * @returns {{ start: Function, stop: Function }}
 */
export function startCamera(videoElement, tracker) {
  const camera = new window.Camera(videoElement, {
    onFrame: async () => {
      await tracker.send({ image: videoElement });
    },
    width: CAMERA_CONFIG.width,
    height: CAMERA_CONFIG.height,
  });

  camera
    .start()
    .then(() => {
      console.log(
        "Kamera aktif! Sedang memuat model (layar mungkin sedikit freeze), silakan berdiri di depan kamera...",
      );
    })
    .catch((err) => {
      console.error(
        "Gagal mengakses kamera! Pastikan izin kamera sudah diberikan di browser.",
        err,
      );
    });

  return {
    start: () => camera.start(),
    stop: () => camera.stop(),
  };
}
