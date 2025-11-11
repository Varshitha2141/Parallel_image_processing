// server.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const { Worker } = require("worker_threads");

const app = express();
const upload = multer({ dest: "uploads/" }); // save uploaded files in /uploads

// Serve frontend files from the public folder
app.use(express.static("public"));

// POST route for image processing
app.post("/process", upload.single("image"), (req, res) => {
  const { operation, mode } = req.body; // operation = grayscale, blur, edge; mode = sequential/parallel

  // Create a worker thread to handle image processing
  const worker = new Worker("./worker.js", {
    workerData: {
      file: req.file.path,
      operation,
      mode,
    },
  });

  // When worker finishes processing
  worker.on("message", (result) => {
    res.download(result.outputPath, "processed.png");
  });

  worker.on("error", (err) => {
    console.error("Worker error:", err);
    res.status(500).send("Error during processing");
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
