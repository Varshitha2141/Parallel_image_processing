document.getElementById("uploadForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  const image = document.getElementById("image").files[0];
  const operation = document.getElementById("operation").value;
  const mode = document.getElementById("mode").value;

  formData.append("image", image);
  formData.append("operation", operation);
  formData.append("mode", mode);

  const button = e.target.querySelector("button");
  button.disabled = true;
  button.textContent = "Processing...";

  try {
    const res = await fetch("/process", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Processing failed");

    // Convert response into blob (image)
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    const preview = document.getElementById("preview");
    const downloadLink = document.getElementById("downloadLink");

    preview.src = url;
    downloadLink.href = url;
    downloadLink.hidden = false;

    button.textContent = "Process Image";
    button.disabled = false;
  } catch (err) {
    alert("Error processing image!");
    console.error(err);
    button.textContent = "Process Image";
    button.disabled = false;
  }
});
