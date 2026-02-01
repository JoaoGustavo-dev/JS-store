# JS Store - Vanilla JavaScript E-commerce

![Status](https://img.shields.io/badge/Status-Concluído-success)
![License](https://img.shields.io/badge/License-MIT-blue)

Uma aplicação de e-commerce completa (Single Page Application) construída inteiramente com **JavaScript Puro (Vanilla JS)**, focada em performance, manipulação do DOM e consumo de API externa.

🔗 **Acesse o projeto online:** [Clique aqui para ver a demo](https://gregarious-mandazi-c3e13f.netlify.app/)


##  Funcionalidades

- **Vitrine Dinâmica:** Renderização de produtos consumidos da [FakeStoreAPI](https://fakestoreapi.com/).
- **Carrinho de Compras:**
  - Adicionar/Remover itens.
  - Cálculo automático de totais.
  - **Persistência de Dados:** O carrinho é salvo no `localStorage`, mantendo os itens mesmo após recarregar a página.
- **Modal de Detalhes:** Visualização expandida do produto com galeria e descrição (com scroll lock na página principal).
- **Filtros e Busca:** Filtragem por categorias e barra de pesquisa em tempo real.
- **UX/UI:**
  - Feedback visual com **Toasts** (SweetAlert2).
  - Animações de entrada e carregamento (Skeleton Loading).
  - Design totalmente responsivo (Mobile First).

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Semântico)
- **CSS3** (Flexbox, Grid, Animações e Responsividade)
- **JavaScript (ES6+)**
  - `fetch` API & `async/await`
  - Manipulação do DOM
  - Event Delegation
  - LocalStorage
  - Modules (Organização de código)

## 🧠 Aprendizados e Conceitos Aplicados

Este projeto foi desenvolvido para consolidar conhecimentos fundamentais de Front-end sem a dependência de frameworks:

1. **Manipulação do DOM:** Criação e injeção de elementos HTML via JS.
2. **Assincronismo:** Tratamento de promessas e erros (`try/catch/finally`) ao consumir APIs.
3. **Gerenciamento de Estado:** Controle do array do carrinho e sincronização com a interface.
4. **Performance:** Uso de `Event Delegation` para gerenciar cliques em listas dinâmicas.