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



const user = {
  nome: "Afonso Dev",
  email: "afonso@email.com",
  telefone: "+244 900 000 000",
  departamento: "TI",
  cargo: "Front-end Developer",
  status: "Ativo"
};

const fields = ["nome", "email", "telefone", "departamento", "cargo", "status"];

function loadProfile() {
  fields.forEach(id => {
    document.getElementById(id).value = user[id];
  });

  document.getElementById("profileName").innerText = user.nome;
  document.getElementById("profileRole").innerText = user.cargo;
}

function toggleEdit(edit) {
  fields.forEach(id => {
    document.getElementById(id).disabled = !edit;
  });

  document.getElementById("formActions").classList.toggle("hidden", !edit);
}

function saveProfile() {
  fields.forEach(id => {
    user[id] = document.getElementById(id).value;
  });

  loadProfile();
  toggleEdit(false);

  alert("Perfil atualizado com sucesso!");
}

loadProfile();

const avatar = document.getElementById("avatar");
const avatarInput = document.getElementById("avatarInput");

// Clique no avatar abre o input
avatar.parentElement.addEventListener("click", () => {
  avatarInput.click();
});

// Preview da imagem
avatarInput.addEventListener("change", () => {
  const file = avatarInput.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Selecione uma imagem válida");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    avatar.src = reader.result;
    user.avatar = reader.result; // pronto para enviar ao backend
  };
  reader.readAsDataURL(file);
});
