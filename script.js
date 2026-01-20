const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const previewText = document.getElementById("previewText");
const processBtn = document.getElementById("processBtn");
const downloadBtn = document.getElementById("downloadBtn");

let uploadedImage = null;

imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  uploadedImage = file;
  const reader = new FileReader();
  reader.onload = () => {
    previewImage.src = reader.result;
    previewText.style.display = "none";
  };
  reader.readAsDataURL(file);
});

processBtn.addEventListener("click", () => {
  if (!uploadedImage) {
    alert("Please upload an image first.");
    return;
  }

  processBtn.innerText = "Processing...";
  setTimeout(() => {
    // MOCK RESULT (API READY PLACEHOLDER)
    processBtn.innerText = "Background Removed";
    downloadBtn.disabled = false;
  }, 2000);
});

downloadBtn.addEventListener("click", () => {
  // Placeholder download
  const link = document.createElement("a");
  link.href = previewImage.src;
  link.download = "background-removed.png";
  link.click();
});
