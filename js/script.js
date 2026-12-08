/* =========================================================
   MINHA JOIA - JAVASCRIPT
   Funciona com páginas HTML independentes.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // Botões "Mais informações" dos cards
  document.addEventListener("click", function (evento) {
    const botao = evento.target.closest(".btn-info");
    if (!botao) return;

    const card = botao.closest(".card");
    const detalhes = card ? card.querySelector(".detalhes") : null;
    if (!detalhes) return;

    detalhes.classList.toggle("aberto");
    botao.textContent = detalhes.classList.contains("aberto")
      ? "Menos informações"
      : "Mais informações";
  });

  // Formulário de contato (demonstração; não envia e-mail real)
  const formulario = document.getElementById("formulario");
  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      const mensagem = document.getElementById("mensagem-ok");
      if (mensagem) {
        mensagem.textContent =
          "Cadastro feito! Você receberá nossas novidades.";
      }
      formulario.reset();
    });
  }

  // Sistema de busca do catálogo
  const campoBusca = document.getElementById("busca-perfume");
  const listaResultados = document.getElementById("resultados-busca");
  const mensagemBusca = document.getElementById("mensagem-busca");
  const areaCards = document.querySelector(".cards");

  if (campoBusca && listaResultados && areaCards) {
    const cards = Array.from(areaCards.querySelectorAll(".card"));

    // Remove acentos e ignora maiúsculas/minúsculas.
    function normalizar(texto) {
      return texto
        .toLocaleLowerCase("pt-BR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    const produtos = cards.map(function (card) {
      const titulo = card.querySelector("h3");
      return {
        card: card,
        nome: titulo ? titulo.textContent.trim() : "Produto",
        busca: normalizar(titulo ? titulo.textContent : ""),
      };
    });

    function pontuar(produto, termo) {
      if (produto.busca === termo) return 100;
      if (produto.busca.startsWith(termo)) return 80;
      if (produto.busca.includes(termo)) return 65;

      const palavras = termo.split(" ").filter(Boolean);
      if (!palavras.length) return 0;
      const encontradas = palavras.filter(function (palavra) {
        return produto.busca.includes(palavra);
      }).length;
      return (encontradas / palavras.length) * 50;
    }

    function limparResultados() {
      listaResultados.innerHTML = "";
    }

    function mostrarTodos() {
      // Garante que todos os produtos apareçam ao carregar a página.
      mostrarTodos();
      produtos.forEach(function (produto) {
        produto.card.hidden = false;
      });
    }

    function selecionarProduto(produto) {
      campoBusca.value = produto.nome;
      limparResultados();
      produtos.forEach(function (item) {
        item.card.hidden = item !== produto;
      });
      produto.card.scrollIntoView({ behavior: "smooth", block: "center" });
      produto.card.classList.add("card-encontrado");
      window.setTimeout(function () {
        produto.card.classList.remove("card-encontrado");
      }, 1800);
      if (mensagemBusca)
        mensagemBusca.textContent = "Produto encontrado: " + produto.nome;
    }

    campoBusca.addEventListener("input", function () {
      const termoOriginal = campoBusca.value.trim();
      const termo = normalizar(termoOriginal);
      limparResultados();

      if (!termo) {
        mostrarTodos();
        if (mensagemBusca) mensagemBusca.textContent = "";
        return;
      }

      const correspondencias = produtos
        .map(function (produto) {
          return { produto: produto, pontos: pontuar(produto, termo) };
        })
        .filter(function (item) {
          return item.pontos > 0;
        })
        .sort(function (a, b) {
          return (
            b.pontos - a.pontos ||
            a.produto.nome.localeCompare(b.produto.nome, "pt-BR")
          );
        });

      // Filtra os cards em tempo real.
      const encontrados = new Set(
        correspondencias.map(function (item) {
          return item.produto;
        }),
      );
      produtos.forEach(function (produto) {
        produto.card.hidden = !encontrados.has(produto);
      });

      // Mostra até seis sugestões clicáveis.
      correspondencias.slice(0, 6).forEach(function (item) {
        const opcao = document.createElement("button");
        opcao.type = "button";
        opcao.className = "resultado-busca-item";
        opcao.setAttribute("role", "option");
        opcao.textContent = item.produto.nome;
        opcao.addEventListener("click", function () {
          selecionarProduto(item.produto);
        });
        listaResultados.appendChild(opcao);
      });

      if (mensagemBusca) {
        mensagemBusca.textContent = correspondencias.length
          ? correspondencias.length +
            (correspondencias.length === 1
              ? " produto encontrado."
              : " produtos encontrados.")
          : "Nenhum perfume encontrado. Tente outro nome ou parte do nome.";
      }
    });

    // Enter seleciona o primeiro resultado; Escape limpa a busca.
    campoBusca.addEventListener("keydown", function (evento) {
      if (evento.key === "Enter") {
        const primeiro = listaResultados.querySelector(".resultado-busca-item");
        if (primeiro) {
          evento.preventDefault();
          primeiro.click();
        }
      }
      if (evento.key === "Escape") {
        campoBusca.value = "";
        limparResultados();
        mostrarTodos();
        if (mensagemBusca) mensagemBusca.textContent = "";
      }
    });
  }

  // Carrossel de fotos
  document.querySelectorAll(".carrossel").forEach(function (carrossel) {
    const pista = carrossel.querySelector(".carrossel-pista");
    const anterior = carrossel.querySelector(".seta-anterior");
    const proxima = carrossel.querySelector(".seta-proxima");
    const slide = carrossel.querySelector(".slide");
    if (!pista || !anterior || !proxima || !slide) return;

    // Distância de um passo: largura de uma foto + o espaço entre elas
    function passo() {
      const espaco = parseFloat(getComputedStyle(pista).columnGap) || 0;
      return slide.getBoundingClientRect().width + espaco;
    }

    function chegouNoFim() {
      return pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 5;
    }

    proxima.addEventListener("click", function () {
      if (chegouNoFim()) {
        pista.scrollTo({ left: 0 });
      } else {
        pista.scrollBy({ left: passo() });
      }
    });

    anterior.addEventListener("click", function () {
      if (pista.scrollLeft <= 5) {
        pista.scrollTo({ left: pista.scrollWidth });
      } else {
        pista.scrollBy({ left: -passo() });
      }
    });
  });
});
