const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");
const texts = document.querySelectorAll(".sidebar-text");

let isCollapsed = false;

toggleBtn.addEventListener("click", () => {
  isCollapsed = !isCollapsed;

  sidebar.classList.toggle("sidebar-collapsed");

  texts.forEach(text => {
    text.classList.toggle("hidden", isCollapsed);
  });
});





const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

// Clique abre o input
dropzone.addEventListener("click", () => fileInput.click());

// Drag over
dropzone.addEventListener("dragover", e => {
  e.preventDefault();
  dropzone.classList.add("border-teal-400");
});

// Drag leave
dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("border-teal-400");
});

// Drop
dropzone.addEventListener("drop", e => {
  e.preventDefault();
  dropzone.classList.remove("border-teal-400");
  handleFiles(e.dataTransfer.files);
});

// Input change
fileInput.addEventListener("change", e => {
  handleFiles(e.target.files);
});

// PROCESSAR ARQUIVOS
function handleFiles(files) {
  [...files].forEach(file => {
    addFile(file);
  });
}

// ADICIONAR NA LISTA
function addFile(file) {
  const item = document.createElement("div");
  item.className =
    "flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10";

  item.innerHTML = `
    <div class="flex items-center gap-3">
      <i class="ph ph-file text-xl text-teal-400"></i>
      <div>
        <p class="text-sm font-medium">${file.name}</p>
        <p class="text-xs text-gray-400">${formatSize(file.size)}</p>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <div class="w-24 h-2 bg-zinc-700 rounded overflow-hidden">
        <div class="progress h-full bg-teal-400 w-0"></div>
      </div>
      <button class="remove text-red-400 hover:text-red-500">
        <i class="ph ph-trash"></i>
      </button>
    </div>
  `;

  fileList.appendChild(item);

  // Simular upload
  const progress = item.querySelector(".progress");
  let percent = 0;
  const interval = setInterval(() => {
    percent += 10;
    progress.style.width = percent + "%";

    if (percent >= 100) clearInterval(interval);
  }, 200);

  // Remover
  item.querySelector(".remove").onclick = () => item.remove();
}

// FORMATAR TAMANHO
function formatSize(bytes) {
  const sizes = ["Bytes", "KB", "MB", "GB"];
  if (bytes === 0) return "0 Byte";
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(1) + " " + sizes[i];
}

const formData = new FormData();
formData.append("file", file);

// fetch("/upload", { method: "POST", body: formData })
