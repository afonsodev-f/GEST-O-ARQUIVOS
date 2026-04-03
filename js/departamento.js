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




  let users = [];
        let currentPage = 1;
        const rowsPerPage = 5;

        const tableBody = document.getElementById("tableBody");
        const modal = document.getElementById("userModal");
        const form = document.getElementById("userForm");

        function renderTable() {
            tableBody.innerHTML = "";

            const start = (currentPage - 1) * rowsPerPage;
            const paginated = users.slice(start, start + rowsPerPage);

            paginated.forEach((user, index) => {
                const tr = document.createElement("tr");
                tr.className = "border-b border-zinc-800 hover:bg-zinc-800/50";

                tr.innerHTML = `
      <td class="p-3">${user.nome}</td>
      <td>${user.email}</td>
      <td>${user.telefone}</td>
      <td>${user.status}</td>
      <td class="p-3 text-right flex gap-2 justify-end">
        <button onclick="editUser(${start + index})" class="text-blue-400 hover:text-blue-300">
          <i class="ph ph-pencil"></i>
        </button>
        <button onclick="deleteUser(${start + index})" class="text-red-400 hover:text-red-300">
          <i class="ph ph-trash"></i>
        </button>
      </td>
    `;

                tableBody.appendChild(tr);
            });
        }

        function openModal(edit = false, index = null) {
            modal.classList.remove("hidden");
            modal.classList.add("flex");

            if (!edit) {
                form.reset();
                document.getElementById("editIndex").value = "";
                document.getElementById("modalTitle").innerText = "Adicionar Utilizador";
            }
        }

        function closeModal() {
            modal.classList.add("hidden");
        }

        form.addEventListener("submit", e => {
            e.preventDefault();

            const user = {
                nome: nome.value,
                email: email.value,
                telefone: telefone.value,
                status: status.value
            };

            const index = document.getElementById("editIndex").value;

            if (index === "") {
                users.push(user);
            } else {
                users[index] = user;
            }

            closeModal();
            renderTable();
        });

        function editUser(index) {
            const user = users[index];

            nome.value = user.nome;
            email.value = user.email;
            telefone.value = user.telefone;
            status.value = user.status;

            document.getElementById("editIndex").value = index;
            document.getElementById("modalTitle").innerText = "Editar Utilizador";

            openModal(true);
        }

        function deleteUser(index) {
            if (confirm("Deseja remover este utilizador?")) {
                users.splice(index, 1);
                renderTable();
            }
        }



        