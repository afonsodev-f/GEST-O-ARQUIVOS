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




const exportTable = document.getElementById("exportTable");
const exportBtn = document.getElementById("exportBtn");
const selectAll = document.getElementById("selectAll");
const exportFormat = document.getElementById("exportFormat");

// Dados fake
const documents = [
  { id: 1, name: "Contrato.pdf", type: "PDF", size: "1.2 MB", date: "2025-01-10" },
  { id: 2, name: "Relatório.docx", type: "DOCX", size: "850 KB", date: "2025-01-12" },
  { id: 3, name: "Planilha.xlsx", type: "XLSX", size: "600 KB", date: "2025-01-15" },
];

// Render
function renderExportTable() {
  exportTable.innerHTML = "";

  documents.forEach(doc => {
    exportTable.innerHTML += `
      <tr class="border-t border-white/10 hover:bg-white/5">
        <td class="p-3">
          <input type="checkbox" class="doc-check" value="${doc.id}">
        </td>
        <td class="p-3 flex items-center gap-2">
          <i class="ph ph-file text-teal-400"></i>
          ${doc.name}
        </td>
        <td>${doc.type}</td>
        <td>${doc.size}</td>
        <td>${doc.date}</td>
      </tr>
    `;
  });
}

renderExportTable();

// Selecionar todos
selectAll.addEventListener("change", e => {
  document.querySelectorAll(".doc-check")
    .forEach(cb => cb.checked = e.target.checked);
});

// Exportar
exportBtn.addEventListener("click", () => {
  const selected = [...document.querySelectorAll(".doc-check:checked")];

  if (!selected.length) {
    alert("Selecione pelo menos um documento");
    return;
  }

  exportBtn.innerHTML = `
    <i class="ph ph-circle-notch animate-spin"></i>
    Exportando...
  `;

  setTimeout(() => {
    alert(
      `📦 ${selected.length} documento(s) exportado(s) em formato ${exportFormat.value.toUpperCase()}`
    );

    exportBtn.innerHTML = `
      <i class="ph ph-download"></i>
      Exportar Selecionados
    `;
  }, 1500);
});
