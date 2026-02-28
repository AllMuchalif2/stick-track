import { Renderer } from "./src/renderer/index.js";
import { createTracker, startCamera } from "./src/tracker.js";
import { initUI } from "./src/ui.js";

const videoElement = document.querySelector(".input_video");
const canvasElement = document.querySelector(".output_canvas");

console.log("Menyiapkan model AI... Silakan tunggu.");

const renderer = new Renderer(canvasElement);
const tracker = createTracker((results) => renderer.renderFrame(results));
const cameraControls = startCamera(videoElement, tracker);

initUI(cameraControls);
