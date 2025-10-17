let images = [];
let currentImageIndex = 0;

const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("fileInput");
const galleryGrid = document.getElementById("galleryGrid");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const uploadAllContainer = document.getElementById("uploadAllContainer");

// Scroll
function scrollToGallery() {
  document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
}

// Upload click
uploadArea.addEventListener("click", () => fileInput.click());

// Drag & drop
uploadArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadArea.classList.add("drag-over");
});
uploadArea.addEventListener("dragleave", () =>
  uploadArea.classList.remove("drag-over")
);
uploadArea.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadArea.classList.remove("drag-over");
  handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener("change", (e) => handleFiles(e.target.files));

function handleFiles(files) {
  Array.from(files).forEach((file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imgData = { src: e.target.result, id: Date.now() + Math.random() };
        images.push(imgData);
        addImage(imgData);
        updateUI();
      };
      reader.readAsDataURL(file);
    }
  });
}

function addImage(imgData) {
  const div = document.createElement("div");
  div.className = "gallery-item";
  div.dataset.id = imgData.id;

  const img = document.createElement("img");
  img.src = imgData.src;
  img.onclick = () => openModal(imgData.id);

  const del = document.createElement("button");
  del.className = "delete-btn";
  del.innerHTML = "×";
  del.onclick = (e) => {
    e.stopPropagation();
    removeImage(imgData.id);
  };

  div.append(img, del);
  galleryGrid.appendChild(div);
}

function removeImage(id) {
  images = images.filter((i) => i.id !== id);
  const el = document.querySelector(`[data-id="${id}"]`);
  if (el) {
    el.style.animation = "fadeOut 0.3s";
    setTimeout(() => el.remove(), 300);
  }
  updateUI();
}

function updateUI() {
  if (images.length === 0) {
    uploadArea.style.display = "flex";
    uploadAllContainer.classList.add("hidden");
    emptyState.classList.remove("hidden");
  } else {
    uploadArea.style.display = "none";
    emptyState.classList.add("hidden");
    uploadAllContainer.classList.remove("hidden");
  }
}

function openModal(id) {
  currentImageIndex = images.findIndex((i) => i.id === id);
  modalImage.src = images[currentImageIndex].src;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function navigateImage(dir) {
  if (images.length < 1) return;
  currentImageIndex = (currentImageIndex + dir + images.length) % images.length;
  modalImage.style.opacity = "0";
  setTimeout(() => {
    modalImage.src = images[currentImageIndex].src;
    modalImage.style.opacity = "1";
  }, 150);
}

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("active")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") navigateImage(-1);
  if (e.key === "ArrowRight") navigateImage(1);
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Upload All button action (you can modify to send data to a backend later)
document.getElementById("uploadAllBtn").addEventListener("click", () => {
  alert(`You have uploaded ${images.length} image(s)!`);
});

updateUI();
