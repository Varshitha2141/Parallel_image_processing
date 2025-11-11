// worker.js
const { workerData, parentPort } = require("worker_threads");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

(async () => {
  try {
    const { file, operation, mode } = workerData;
    const inputPath = path.resolve(file);
    const outputPath = path.resolve(
      `uploads/output_${Date.now()}_${operation}.png`
    );

    const start = Date.now();

    let image = sharp(inputPath);

    // Apply operation (simulating parallel vs sequential)
    if (operation === "grayscale") {
      image = image.grayscale();
    } else if (operation === "blur") {
      image = image.blur(3);
    } else if (operation === "edge") {
      // Using convolution kernel for edge detection
      const edgeKernel = {
        width: 3,
        height: 3,
        kernel: [
          -1, -1, -1,
          -1,  8, -1,
          -1, -1, -1
        ]
      };
      image = image.convolve(edgeKernel);
    }

    // Save processed image
    await image.toFile(outputPath);

    const end = Date.now();
    console.log(
      `✅ ${operation.toUpperCase()} (${mode}) completed in ${end - start} ms`
    );

    parentPort.postMessage({ outputPath });
  } catch (err) {
    console.error("Worker error:", err);
  }
})();
