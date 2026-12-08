const test = require('node:test');
const assert = require('node:assert');
const { produtos, filtrarPorCategoria, alternarDisponibilidade, gerarLinkWhatsApp } = require('./loja');

test('Deve filtrar semijoias por categoria corretamente', () => {
  const aneis = filtrarPorCategoria(produtos, 'Anéis');
  assert.strictEqual(aneis.length, 1);
  assert.strictEqual(aneis[0].nome, 'Anel Solitário Dourado');
});

test('Deve alternar status de disponibilidade no painel da lojista', () => {
  const itemAtualizado = alternarDisponibilidade(produtos, 3);
  assert.strictEqual(itemAtualizado.disponivel, true);
});

test('Deve gerar URL segura para o WhatsApp quando o item está disponível', () => {
  const link = gerarLinkWhatsApp('5579999999999', produtos[0]);
  assert.ok(link.startsWith('https://wa.me/5579999999999?text='));
  assert.ok(link.includes('USE%20ANY%20SEMIJOIAS'));
});
