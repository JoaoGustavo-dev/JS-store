export const buscarProdutos = async () => {
  const loader = document.getElementById("loading");
  try {
    if (loader) loader.style.display = "flex";
    const url = "https://fakestoreapi.com/products";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Problema ao chamar o banco de dados");
    }

    const dados = await response.json();

    return dados;
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
  } finally {
    if (loader) loader.style.display = "none";
  }
};
