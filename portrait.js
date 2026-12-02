const controls = document.getElementById("portrait-controls");
const input = document.getElementById("portrait-input");
const photo = document.getElementById("portrait-photo");
const placeholder = document.getElementById("portrait-placeholder");
const remove = document.getElementById("portrait-remove");
const status = document.getElementById("portrait-status");

controls.hidden = false;
let previewUrl;

function clearPreview() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
  photo.removeAttribute("src");
  photo.hidden = true;
  placeholder.hidden = false;
  remove.hidden = true;
  input.value = "";
}

input.addEventListener("change", () => {
  const file = input.files[0];
  if (!file) return;

  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  photo.src = previewUrl;
  status.textContent = "";
});

photo.addEventListener("load", () => {
  photo.hidden = false;
  placeholder.hidden = true;
  remove.hidden = false;
  status.textContent = "Photo preview ready.";
});

photo.addEventListener("error", () => {
  clearPreview();
  status.textContent = "This photo could not be opened. Try a JPEG, PNG, or WebP image.";
});

remove.addEventListener("click", () => {
  clearPreview();
  status.textContent = "Photo preview removed.";
  input.focus();
});
