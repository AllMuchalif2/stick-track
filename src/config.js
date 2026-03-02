/**
 * config.js
 * Semua konfigurasi terpusat di sini.
 */

export const CAMERA_CONFIG = {
  width: 640,
  height: 480,
};

export const MODEL_CONFIG = {
  modelComplexity: 0,
  smoothLandmarks: true,
  enableSegmentation: false,
  smoothSegmentation: true,
  refineFaceLandmarks: false,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5,
};

export const DRAW_CONFIG = {
  lineWidth: 18,
  color: "#000000",
  backgroundColor: "#00ff37ff",
  headRadiusFactor: 1.0, // turunkan = kepala kecil, naikkan = kepala besar
};
