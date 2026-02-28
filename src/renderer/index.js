/**
 * renderer/index.js
 * Kelas Renderer utama yang mengorkestrasi semua sub-modul gambar.
 */

import { DRAW_CONFIG } from "../config.js";
import { drawBody } from "./body.js";
import { drawFace } from "./face.js";

export class Renderer {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext("2d");
    this.lineWidth = DRAW_CONFIG.lineWidth;
    this.color = DRAW_CONFIG.color;
  }

  /**
   * Mempersiapkan canvas (bersihkan dan set gaya) lalu render satu frame.
   * @param {Object} results - Hasil dari MediaPipe Holistic.
   */
  renderFrame(results) {
    this._clearCanvas();
    this._applyStyle();

    const { poseLandmarks: pose, faceLandmarks: face } = results;

    const neck = drawBody(this.ctx, this.canvas, pose);

    if (face && pose) {
      drawFace(this.ctx, this.canvas, face, this.color, neck);
    }
  }

  /** Bersihkan canvas dengan background putih. */
  _clearCanvas() {
    this.ctx.fillStyle = DRAW_CONFIG.backgroundColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /** Terapkan gaya garis (spidol tebal). */
  _applyStyle() {
    this.ctx.lineWidth = this.lineWidth;
    this.ctx.strokeStyle = this.color;
    this.ctx.fillStyle = this.color;
    this.ctx.lineCap = "round";
    this.ctx.lineJoin = "round";
  }
}
