const vitrineProdutos = document.querySelector("#vitrine-produtos");
const listaProdutosCarrinho = document.querySelector(".lista-produtos");

export const renderizarProdutos = (produtos) => {
  let htmlMontado = "";

  produtos.forEach((produto) => {
    htmlMontado += `<div class="card-produto">
        <img
          data-id="${produto.id}"
          src="${produto.image}"
          alt="Roupa"
          class="img-produto-clicavel"
        />
        <div class="info-produto">
          <h3>${produto.title}</h3>
          <p class="categoria">${produto.category}</p>
          <span class="preco">R$ ${produto.price.toFixed(2).replace(".", ",")}</span>
          <button data-id="${produto.id}" class="btn-adicionar">Adicionar</button>
        </div>
      </div>`;
  });

  vitrineProdutos.innerHTML = htmlMontado;
};

const cartShopping = document.querySelector(".cart-shopping");
const overlay = document.querySelector("#overlay-carrinho");
const carrinhoLateral = document.querySelector(".carrinho-lateral");
const fecharCarrinho = document.querySelector("#fechar-carrinho");

cartShopping.addEventListener("click", () => {
  overlay.classList.add("aberto");
  carrinhoLateral.classList.add("aberto");

  if (carrinhoLateral.classList.contains('aberto')) {
        document.body.classList.add('no-scroll');
    } else {
        document.body.classList.remove('no-scroll');
    }
});

fecharCarrinho.addEventListener("click", () => {
  overlay.classList.remove("aberto");
  carrinhoLateral.classList.remove("aberto");
  document.body.classList.remove('no-scroll');
});

export const inicializarEventosVitrine = (callbackAdicionar) => {
  vitrineProdutos.addEventListener("click", (e) => {
    const botao = e.target.closest(".btn-adicionar");

    if (botao) {
      callbackAdicionar(botao.dataset.id);
    }
  });
};

export const renderizaCarrinho = (carrinho) => {
  let htmlMontado = "";

  carrinho.forEach((produto) => {
    htmlMontado += `
        <div class="card-carrinho">
          <img src="${produto.image}" alt="Produto" />

          <div class="conteudo-card">
            <div class="info-carrinho">
              <span class="titulo-carrinho">${produto.title}</span>
              <p class="preco-carrinho">R$ ${produto.price.toFixed(2).replace(".", ",")}</p>
            </div>

            <div class="acoes-carrinho">
              <div class="quantidade-container">
                <button class="botao-menos" data-id="${produto.id}">-</button>
                <span>${produto.quantidade}</span>
                <button class="botao-mais" data-id="${produto.id}">+</button>
              </div>
              <button data-id="${produto.id}" class="remover-item">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>`;
  });

  listaProdutosCarrinho.innerHTML = htmlMontado;

  atualizarPrecoCarrinho(carrinho);
};

export const inicializarEventosCarrinho = (adicionar, remover, diminuir) => {
  listaProdutosCarrinho.addEventListener("click", (e) => {
    if (e.target.closest(".botao-mais")) {
      const id = e.target.closest(".botao-mais").dataset.id;
      adicionar(id);
    } else if (e.target.closest(".botao-menos")) {
      const id = e.target.closest(".botao-menos").dataset.id;
      diminuir(id);
    } else if (e.target.closest(".remover-item")) {
      const id = e.target.closest(".remover-item").dataset.id;
      remover(id);
    }
  });
};

export const atualizarPrecoCarrinho = (carrinho) => {
  const precoTotal = carrinho.reduce((acumulador, produto) => {
    return acumulador + produto.quantidade * produto.price;
  }, 0);

  const elementoPreco = document.getElementById("preco-total");

  elementoPreco.innerText = precoTotal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};
