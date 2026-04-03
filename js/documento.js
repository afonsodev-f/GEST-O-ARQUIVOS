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




const documents = [
  {
    nome: "Relatório Financeiro.pdf",
    tipo: "PDF",
    departamento: "Financeiro",
    data: "2026-01-05"
  },
  {
    nome: "Contrato Funcionário.docx",
    tipo: "WORD",
    departamento: "RH",
    data: "2026-01-03"
  },
  {
    nome: "Plano Estratégico.xlsx",
    tipo: "EXCEL",
    departamento: "Direção",
    data: "2026-01-01"
  },
   {
    nome: "Plano Estratégico.xlsx",
    tipo: "EXCEL",
    departamento: "Direção",
    data: "2026-01-01"
  }
];

const gridView = document.getElementById("gridView");
const listView = document.getElementById("listView");
const listTable = document.getElementById("listTable");

function getIcon(type) {
  switch (type) {
    case "PDF": return "ph-file-pdf text-red-400";
    case "WORD": return "ph-file-doc text-blue-400";
    case "EXCEL": return "ph-file-xls text-green-400";
    default: return "ph-file";
  }
}

function renderDocuments() {
  gridView.innerHTML = "";
  listTable.innerHTML = "";

  documents.forEach((doc, index) => {

    /* GRID */
    gridView.innerHTML += `
      <div class="bg-zinc-900 rounded-xl p-4 hover:bg-zinc-800 transition cursor-pointer">
        <i class="ph ${getIcon(doc.tipo)} text-4xl mb-3"></i>
        <p class="font-medium truncate">${doc.nome}</p>
        <p class="text-xs text-gray-400">${doc.departamento}</p>
        <p class="text-xs text-gray-500">${doc.data}</p>
      </div>
    `;

    /* LIST */
    listTable.innerHTML += `
      <tr class="border-b border-zinc-800 hover:bg-zinc-800/50">
        <td class="p-3 flex items-center gap-2">
          <i class="ph ${getIcon(doc.tipo)}"></i>
          ${doc.nome}
        </td>
        <td>${doc.tipo}</td>
        <td>${doc.departamento}</td>
        <td>${doc.data}</td>
        <td class="p-3 text-right">
          <button class="text-blue-400"><i class="ph ph-eye"></i></button>
          <button class="text-yellow-400 mx-2"><i class="ph ph-pencil"></i></button>
          <button class="text-red-400"><i class="ph ph-trash"></i></button>
        </td>
      </tr>
    `;
  });
}

function setView(view) {
  if (view === "grid") {
    gridView.classList.remove("hidden");
    listView.classList.add("hidden");
  } else {
    listView.classList.remove("hidden");
    gridView.classList.add("hidden");
  }
}

renderDocuments();
