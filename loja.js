const produtos = [
  { id: 1, nome: "Anel Solitário Dourado", categoria: "Anéis", preco: 120.00, disponivel: true },
  { id: 2, nome: "Colar Ponto de Luz", categoria: "Colares", preco: 150.00, disponivel: true },
  { id: 3, nome: "Brinco Argola Cravejada", categoria: "Brincos", preco: 95.00, disponivel: false }
];

function filtrarPorCategoria(lista, categoria) {
  if (!categoria || categoria === "Todos") return lista;
  return lista.filter(item => item.categoria === categoria);
}

function alternarDisponibilidade(lista, id) {
  const produto = lista.find(item => item.id === id);
  if (!produto) throw new Error("Produto não encontrado");
  produto.disponivel = !produto.disponivel;
  return produto;
}

function gerarLinkWhatsApp(telefone, produto) {
  if (!produto.disponivel) return null;
  const mensagem = `Olá! Tenho interesse na peça ${produto.nome} (R$ ${produto.preco.toFixed(2)}) da USE ANY SEMIJOIAS.`;
  return `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
}

module.exports = { produtos, filtrarPorCategoria, alternarDisponibilidade, gerarLinkWhatsApp };
