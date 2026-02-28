/**
 * ui.js
 * Mengelola interaksi UI: tombol Start/Stop, modal Pengaturan, dan color picker.
 */

import { DRAW_CONFIG } from "./config.js";

/**
 * Inisialisasi semua elemen UI.
 * @param {{ start: Function, stop: Function }} cameraControls
 */
export function initUI(cameraControls) {
  const btnStartStop = document.getElementById("btn-startstop");
  const btnSettings = document.getElementById("btn-settings");
  const modalOverlay = document.getElementById("modal-overlay");
  const modalClose = document.getElementById("modal-close");
  const colorInput = document.getElementById("input-bg-color");
  const colorDisplay = document.getElementById("color-hex-display");

  let isRunning = true; // kamera langsung aktif saat halaman dimuat

  // --- Tombol Start / Stop ---
  btnStartStop.addEventListener("click", () => {
    if (isRunning) {
      cameraControls.stop();
      isRunning = false;
      btnStartStop.querySelector(".btn-icon").textContent = "▶";
      btnStartStop.querySelector(".btn-label").textContent = "Start";
      btnStartStop.classList.remove("running");
    } else {
      cameraControls.start();
      isRunning = true;
      btnStartStop.querySelector(".btn-icon").textContent = "⏹";
      btnStartStop.querySelector(".btn-label").textContent = "Stop";
      btnStartStop.classList.add("running");
    }
  });

  // Tandai tombol sebagai running dari awal
  btnStartStop.classList.add("running");

  // --- Tombol Pengaturan ---
  btnSettings.addEventListener("click", () => {
    modalOverlay.classList.remove("hidden");
  });

  // --- Tutup Modal ---
  modalClose.addEventListener("click", () =>
    modalOverlay.classList.add("hidden"),
  );
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.add("hidden");
  });

  // --- Color Picker: ubah background secara real-time ---
  colorInput.addEventListener("input", () => {
    const hex = colorInput.value;
    DRAW_CONFIG.backgroundColor = hex;
    colorDisplay.textContent = hex;
  });

  // Sinkronkan display awal dengan nilai config
  colorInput.value = DRAW_CONFIG.backgroundColor.slice(0, 7); // strip alpha jika ada
  colorDisplay.textContent = colorInput.value;
}
