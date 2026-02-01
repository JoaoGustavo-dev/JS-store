import { buscarProdutos } from "./api.js";
import {
  renderizarProdutos,
  inicializarEventosVitrine,
  renderizaCarrinho,
  inicializarEventosCarrinho,
  atualizarPrecoCarrinho,
} from "./ui.js";
let listaDeProdutos = [];
const memoria = localStorage.getItem("carrinho");
let carrinho = memoria ? JSON.parse(memoria) : [];
const botaoFinalizar = document.querySelector("#finalizar-compra");
const inputPesquisa = document.getElementById("input-pesquisa");
const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseleave = Swal.resumeTimer;
  },
});
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const vitrineProdutos = document.querySelector("#vitrine-produtos");
const modal = document.getElementById("modal-produto");
const fecharModal = document.getElementById("fechar-modal");
const btnAddModal = document.getElementById("modal-add");
const overlay = document.querySelector("#overlay-carrinho");
const carrinhoLateral = document.querySelector(".carrinho-lateral");

const adicionarAoLocalStorage = () => {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
};

renderizaCarrinho(carrinho);
atualizarPrecoCarrinho(carrinho);

const inicializarLoja = async () => {
  try {
    const resposta = await buscarProdutos();

    renderizarProdutos(resposta);

    listaDeProdutos.push(...resposta);

    inicializarEventosVitrine(adicionarAoCarrinho);

    inicializarEventosCarrinho(
      adicionarAoCarrinho,
      removerDoCarrinho,
      diminuirCarrinho,
    );

    filtros();
  } catch (error) {
    throw error;
  }
};

const adicionarAoCarrinho = (id) => {
  const idCorreto = Number(id);

  const produtoEncontrado = listaDeProdutos.find((produto) => {
    return produto.id === idCorreto;
  });

  const itemNoCarrinho = carrinho.find((produto) => {
    return produto.id === idCorreto;
  });

  if (itemNoCarrinho) {
    itemNoCarrinho.quantidade += 1;
  } else {
    produtoEncontrado.quantidade = 1;

    carrinho.push(produtoEncontrado);
  }

  Toast.fire({
    icon: "success",
    title: "Produto adicionado ao carrinho",
  });

  renderizaCarrinho(carrinho);

  adicionarAoLocalStorage();
};

const removerDoCarrinho = (id) => {
  const idCorreto = Number(id);

  carrinho = carrinho.filter((produto) => produto.id !== idCorreto);

  renderizaCarrinho(carrinho);

  adicionarAoLocalStorage();
};

const diminuirCarrinho = (id) => {
  const idCorreto = Number(id);

  const itemNoCarrinho = carrinho.find((produto) => {
    return produto.id === idCorreto;
  });

  if (itemNoCarrinho) {
    itemNoCarrinho.quantidade -= 1;
  }

  if (itemNoCarrinho.quantidade === 0) {
    removerDoCarrinho(idCorreto);
  } else {
    renderizaCarrinho(carrinho);
    adicionarAoLocalStorage();
  }
};

botaoFinalizar.addEventListener("click", () => {
  if (carrinho.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Seu carrinho está vazio!",
    });
  } else {
    Swal.fire({
      icon: "success",
      title: "Sucesso!",
      text: "Sua compra foi finalizada.",
    });

    overlay.classList.remove("aberto");
    carrinhoLateral.classList.remove("aberto");
    document.body.classList.remove("no-scroll");
  }

  carrinho = [];

  renderizaCarrinho(carrinho);

  adicionarAoLocalStorage();
});

inputPesquisa.addEventListener("input", () => {
  const produtoDigitado = inputPesquisa.value;

  const filtroVitrine = listaDeProdutos.filter((produto) => {
    return produto.title.toLowerCase().includes(produtoDigitado.toLowerCase());
  });

  renderizarProdutos(filtroVitrine);
});

const filtros = () => {
  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((botao) => {
        botao.classList.remove("ativo");
      });

      botao.classList.add("ativo");

      const categoriaDoBotao = botao.getAttribute("data-categoria");

      if (categoriaDoBotao === "all") {
        return renderizarProdutos(listaDeProdutos);
      } else {
        const listaFiltrada = listaDeProdutos.filter((produto) => {
          return produto.category === categoriaDoBotao;
        });
        renderizarProdutos(listaFiltrada);
      }
    });
  });
};

const abrirModal = (produto) => {
  const imagem = document.getElementById("modal-img");
  const titulo = document.getElementById("modal-titulo");
  const desc = document.getElementById("modal-descricao");
  const preco = document.getElementById("modal-preco");
  const btnAdd = document.getElementById("modal-add");

  imagem.src = produto.image;
  titulo.innerText = produto.title;
  desc.innerText = produto.description;
  preco.innerText = produto.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  modal.classList.add("aberto");

  btnAdd.setAttribute("data-id", produto.id);
};

btnAddModal.addEventListener("click", () => {
  const id = Number(btnAddModal.getAttribute("data-id"));

  const produto = listaDeProdutos.find((produto) => {
    return produto.id === id;
  });

  if (produto) {
    adicionarAoCarrinho(produto.id);

    Toast.fire({
      icon: "success",
      title: "Produto adicionado ao carrinho",
    });

    modal.classList.remove("aberto");
  }
});

fecharModal.addEventListener("click", () => {
  modal.classList.remove("aberto");
});

vitrineProdutos.addEventListener("click", (e) => {
  if (e.target.classList.contains("img-produto-clicavel")) {
    const id = Number(e.target.getAttribute("data-id"));

    const produto = listaDeProdutos.find((produto) => {
      return produto.id === id;
    });

    abrirModal(produto);
  }
});

inicializarLoja();
