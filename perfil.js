const SESSION_KEY = "mvp_livros_session";

function obterSessao() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) {
    window.location.href = "auth.html";
    return null;
  }
  return JSON.parse(raw);
}

function carregarLivrosUsuario(userId) {
  const chave = `livros_${userId || "guest"}`;
  return JSON.parse(localStorage.getItem(chave) || "[]");
}

function atualizarMetricasPerfil(livros) {
  const totalLidos = livros.filter((l) => l.status === "Lidos").length;
  const totalLendo = livros.filter((l) => l.status === "Lendo").length;
  const totalQuero = livros.filter((l) => l.status === "Quero Ler").length;

  const elLidos = document.getElementById("perfilTotalLidos");
  const elLendo = document.getElementById("perfilTotalLendo");
  const elQuero = document.getElementById("perfilTotalQuero");

  if (elLidos) elLidos.textContent = String(totalLidos);
  if (elLendo) elLendo.textContent = String(totalLendo);
  if (elQuero) elQuero.textContent = String(totalQuero);
}

function configurarFormularioPerfil(user) {
  const form = document.getElementById("formPerfil");
  const inputNome = document.getElementById("inputNomePerfil");
  const inputBio = document.getElementById("inputBioPerfil");
  const elNome = document.getElementById("perfilNome");
  const elEmail = document.getElementById("perfilEmail");
  const elBio = document.getElementById("perfilBio");
  const elAvatar = document.getElementById("perfilAvatar");
  const feedback = document.getElementById("feedbackPerfil");

  if (elNome) elNome.textContent = user.name || "Leitor";
  if (elEmail) elEmail.textContent = user.email || "";
  if (elAvatar) elAvatar.textContent = (user.name || "L").charAt(0).toUpperCase();
  if (inputNome) inputNome.value = user.name || "";

  const bioSalva = localStorage.getItem(`bio_${user.id}`) || "";
  if (bioSalva && elBio) elBio.textContent = bioSalva;
  if (bioSalva && inputBio) inputBio.value = bioSalva;

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const novoNome = (inputNome?.value || "").trim();
    const novaBio = (inputBio?.value || "").trim();

    if (novoNome) {
      user.name = novoNome;
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      localStorage.setItem("usuarioLogado", JSON.stringify(user));
      if (elNome) elNome.textContent = novoNome;
      if (elAvatar) elAvatar.textContent = novoNome.charAt(0).toUpperCase();
    }

    if (novaBio) {
      localStorage.setItem(`bio_${user.id}`, novaBio);
      if (elBio) elBio.textContent = novaBio;
    }

    if (feedback) {
      feedback.textContent = "Alterações salvas com sucesso.";
    }
  });
}

const sessaoAtual = obterSessao();
if (sessaoAtual) {
  window.addEventListener("DOMContentLoaded", () => {
    configurarFormularioPerfil(sessaoAtual);
    const livros = carregarLivrosUsuario(sessaoAtual.id);
    atualizarMetricasPerfil(livros);

    const btnSair = document.getElementById("btnSairPerfil");
    if (btnSair) {
      btnSair.addEventListener("click", () => {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem("usuarioLogado");
        window.location.href = "auth.html";
      });
    }
  });
}