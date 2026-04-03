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



const chat = document.getElementById("chat");
const input = document.getElementById("promptInput");
const sendBtn = document.getElementById("sendBtn");

// Enviar mensagem
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage("user", text);
  input.value = "";

  // Simular IA
  setTimeout(() => {
    addTyping();
    setTimeout(() => {
      removeTyping();
      addMessage("ai", generateResponse(text));
    }, 1200);
  }, 400);
}

// Mensagem
function addMessage(type, text) {
  const msg = document.createElement("div");
  msg.className =
    type === "user"
      ? "ml-auto max-w-[80%] bg-teal-500 text-black p-3 rounded-lg"
      : "mr-auto max-w-[80%] bg-white/10 p-3 rounded-lg";

  msg.innerHTML = `
    <p class="text-sm whitespace-pre-line">${text}</p>
  `;

  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

// Digitando
function addTyping() {
  const typing = document.createElement("div");
  typing.id = "typing";
  typing.className =
    "mr-auto bg-white/10 p-3 rounded-lg text-sm text-gray-400";
  typing.innerHTML = "IA está digitando...";
  chat.appendChild(typing);
  chat.scrollTop = chat.scrollHeight;
}

function removeTyping() {
  document.getElementById("typing")?.remove();
}

// Simulação de resposta
function generateResponse(prompt) {
  return `📌 Resposta da IA:

Com base no seu pedido:
"${prompt}"

Posso ajudar a criar documentos, resumir arquivos, gerar ideias ou automatizar processos.

👉 Integração com API pronta para o backend.`;
}
