const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");
const texts = document.querySelectorAll(".sidebar-text");
const logo = document.getElementById("logo");

let collapsed = false;

toggleBtn.addEventListener("click", () => {
  collapsed = !collapsed;

  sidebar.classList.toggle("w-64");
  sidebar.classList.toggle("w-20");

  texts.forEach(text => text.classList.toggle("hidden"));

  if (collapsed) {
    logo.classList.remove("w-38", "h-38");
    logo.classList.add("w-24", "h-24");
  } else {
    logo.classList.remove("w-24", "h-24");
    logo.classList.add("w-38", "h-38");
  }
});



//tabela
let users = [
  { nome: "Afonso Ferraz", email: "afonso@gmail.com", telefone: "936677878", status: "Activo" },
  { nome: "Maria Silva", email: "maria@gmail.com", telefone: "934556677", status: "Inactivo" },
  { nome: "Carlos Mendes", email: "carlos@gmail.com", telefone: "923445566", status: "Activo" },
  { nome: "Ana Costa", email: "ana@gmail.com", telefone: "911223344", status: "Activo" },
  { nome: "João Paulo", email: "joao@gmail.com", telefone: "988776655", status: "Inactivo" },
];

let currentPage = 1;
const rowsPerPage = 4;
let currentSort = { key: null, asc: true };

const tbody = document.getElementById("tableBody");
const paginationInfo = document.getElementById("paginationInfo");
const searchInput = document.getElementById("searchInput");

function renderTable() {
  let filtered = users.filter(u =>
    Object.values(u).some(v =>
      v.toLowerCase().includes(searchInput.value.toLowerCase())
    )
  );

  const start = (currentPage - 1) * rowsPerPage;
  const paginated = filtered.slice(start, start + rowsPerPage);

  tbody.innerHTML = "";

  paginated.forEach((u, index) => {
    tbody.innerHTML += `
      <tr class="border-b border-zinc-800 hover:bg-zinc-800">
        <td class="p-3">${u.nome}</td>
        <td>${u.email}</td>
        <td >${u.telefone}</td>
        <td>
          <span class="px-2 py-1 text-xs rounded
            ${u.status === "Activo"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"}">
            ${u.status}
          </span>
        </td>
         <td class="p-3 text-right flex gap-2 justify-end">
        <button onclick="editUser" class="text-blue-400 hover:text-blue-300">
          <i class="ph ph-pencil">Editar</i>
        </button>
        <button onclick="deleteUser" class="text-red-400 hover:text-red-300">
          <i class="ph ph-trash">Excluir</i>
        </button>
      </td>
      </tr>
    `;
  });

  paginationInfo.innerText = `Página ${currentPage} de ${Math.ceil(filtered.length / rowsPerPage)}`;
}

function sortTable(key) {
  if (currentSort.key === key) {
    currentSort.asc = !currentSort.asc;
  } else {
    currentSort.key = key;
    currentSort.asc = true;
  }

  users.sort((a, b) => {
    if (a[key] < b[key]) return currentSort.asc ? -1 : 1;
    if (a[key] > b[key]) return currentSort.asc ? 1 : -1;
    return 0;
  });

  renderTable();
}

function nextPage() {
  currentPage++;
  renderTable();
}

function prevPage() {
  if (currentPage > 1) currentPage--;
  renderTable();
}

searchInput.addEventListener("input", () => {
  currentPage = 1;
  renderTable();
});

renderTable();



//Grafico
const ctx = document.getElementById("activityChart");

let chartType = "line";

let chartData = {
  labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
  datasets: [
    {
      label: "Documentos Criados",
      data: [12, 19, 8, 15, 22, 30, 28],
      borderColor: "#2dd4bf",
      backgroundColor: "rgba(45, 212, 191, 0.2)",
      tension: 0.4,
      fill: true
    }
  ]
};

let activityChart = new Chart(ctx, {
  type: chartType,
  data: chartData,
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#e5e7eb"
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "#9ca3af" },
        grid: { color: "#27272a" }
      },
      y: {
        ticks: { color: "#9ca3af" },
        grid: { color: "#27272a" }
      }
    }
  }
});

/* 🔁 Trocar tipo de gráfico */
document.getElementById("chartType").addEventListener("change", (e) => {
  chartType = e.target.value;
  activityChart.destroy();

  activityChart = new Chart(ctx, {
    type: chartType,
    data: chartData,
    options: activityChart.options
  });
});

/* 🔄 Atualização dinâmica (simula API) */
setInterval(() => {
  chartData.datasets[0].data.shift();
  chartData.datasets[0].data.push(Math.floor(Math.random() * 35) + 5);
  activityChart.update();
}, 4000);



const donutCtx = document.getElementById("statusChart");

let statusData = {
  labels: ["Ativos", "Arquivados", "Pendentes"],
  datasets: [
    {
      data: [65, 25, 10],
      backgroundColor: [
        "#2dd4bf", // teal
        "#3b82f6", // blue
        "#facc15"  // yellow
      ],
      borderWidth: 0
    }
  ]
};

let statusChart = new Chart(donutCtx, {
  type: "doughnut",
  data: statusData,
  options: {
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#e5e7eb",
          padding: 15
        }
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const value = ctx.raw;
            const percent = ((value / total) * 100).toFixed(1);
            return `${ctx.label}: ${value} (${percent}%)`;
          }
        }
      }
    }
  }
});

/* 🔄 Atualização dinâmica */
document.getElementById("updateDonut").addEventListener("click", () => {
  statusChart.data.datasets[0].data = [
    Math.floor(Math.random() * 60) + 20,
    Math.floor(Math.random() * 40) + 10,
    Math.floor(Math.random() * 30) + 5
  ];

  statusChart.update();
});




//preloader
  const minPreloadTime = 5000; // 10 segundos
  const startTime = Date.now();

  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('main-content');

    const elapsed = Date.now() - startTime;
    const remainingTime = Math.max(0, minPreloadTime - elapsed);

    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
        mainContent.style.display = 'block';
      }, 500); // tempo do fade-out
    }, remainingTime);
  });

