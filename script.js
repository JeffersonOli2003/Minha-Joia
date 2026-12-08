/* =========================================================
   MINHA JOIA - COMPORTAMENTO (JavaScript)
   São só 3 coisas: trocar de página, abrir "Mais informações"
   nos cards e responder ao formulário.
   ========================================================= */

/* ---------- 1. DESTAQUES DA PÁGINA INICIAL ----------
   Copia os 3 primeiros cards da Coleção para a página inicial. */
const todosOsCards = document.querySelectorAll(".cards .card");

document.getElementById("destaques").innerHTML = Array.from(todosOsCards)
  .slice(0, 3)
  .map(function (card) {
    return card.outerHTML;
  })
  .join("");

/* ---------- 2. BOTÃO "MAIS INFORMAÇÕES" ----------
   Escutamos cliques na página toda. Se o clique foi em um botão
   .btn-info, mostramos ou escondemos o texto extra do card dele. */
document.addEventListener("click", function (evento) {
  const botao = evento.target.closest(".btn-info");
  if (!botao) return; // clicou em outra coisa: não faz nada

  const detalhes = botao.closest(".card").querySelector(".detalhes");
  detalhes.classList.toggle("aberto"); // liga/desliga (o CSS faz o resto)

  if (detalhes.classList.contains("aberto")) {
    botao.textContent = "Menos informações";
  } else {
    botao.textContent = "Mais informações";
  }
});

/* ---------- 3. NAVEGAÇÃO ENTRE AS 5 PÁGINAS ----------
   Os links do menu terminam em #colecao, #familias etc.
   O JavaScript lê essa parte do endereço (location.hash)
   e mostra só a página correspondente. */
const titulosDasPaginas = {
  inicio: "Início",
  colecao: "Coleção",
  familias: "Famílias olfativas",
  historia: "Nossa história",
  contato: "Contato",
};

function mostrarPagina() {
  // Pega o endereço, por exemplo "#colecao", e tira o "#"
  let nome = location.hash.slice(1);

  // Se não for uma página válida, mostra o início
  if (!titulosDasPaginas[nome]) {
    nome = "inicio";
  }

  // Mostra a página certa e esconde as outras
  document.querySelectorAll(".pagina").forEach(function (pagina) {
    pagina.classList.toggle("ativa", pagina.dataset.p === nome);
  });

  // Marca o link do menu da página atual
  document.querySelectorAll("nav a").forEach(function (link) {
    link.classList.toggle("ativo", link.getAttribute("href") === "#" + nome);
  });

  // Muda o título da aba do navegador e volta ao topo
  document.title = titulosDasPaginas[nome] + " | Minha joia";
  window.scrollTo(0, 0);
}

// Roda quando o endereço muda (clique num link) e também ao abrir o site
window.addEventListener("hashchange", mostrarPagina);
mostrarPagina();

/* ---------- 4. FORMULÁRIO DE CADASTRO ----------
   OBS: é só uma demonstração. Para enviar o e-mail de verdade
   seria preciso um servidor. */
document
  .getElementById("formulario")
  .addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede a página de recarregar
    document.getElementById("mensagem-ok").textContent =
      "Cadastro feito! Você receberá nossas novidades.";
    evento.target.reset(); // limpa o campo de e-mail
  });
