const lista = document.querySelector('#lista');
const resumo = document.querySelector('#resumo');
const mensagemEstado = document.querySelector('#mensagem-estado');
const filtros = document.querySelector('#filtros');
const selectCategoria = document.querySelector('#select-categoria');
const modelo = document.querySelector('#tpl-item');

let itens = [];
const favoritos = new Set(JSON.parse(localStorage.getItem('favoritos') ?? '[]'));

async function carregarDados() {
  try {
    const resposta = await fetch('dados.json');
    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status}`);
    }

    itens = await resposta.json();
    preencherCategorias(itens);
    mostrar();
  } catch (erro) {
    resumo.textContent = '';
    mensagemEstado.hidden = false;
    mensagemEstado.textContent = `Não foi possível carregar os dados (${erro.message}). Abra o projeto usando o Live Server.`;
  }
}

function preencherCategorias(dados) {
  const categoriasUnicas = [...new Set(dados.map((item) => item.categoria))].toSorted();
  for (const cat of categoriasUnicas) {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    selectCategoria.append(option);
  }
}

function criarCartao(item) {
  const cartao = modelo.content.firstElementChild.cloneNode(true);
  cartao.dataset.id = item.id;
  cartao.dataset.vacinado = item.vacinado;

  cartao.querySelector('.nome').textContent = item.nome;
  cartao.querySelector('.badge-categoria').textContent = item.categoria;
  cartao.querySelector('.detalhes').textContent =
    `${item.idadeMeses} meses • ${item.vacinado ? 'Vacinado' : 'Vacina pendente'}`;
  cartao.querySelector('.temperamento').textContent =
    `Perfil: ${item.temperamento.join(', ')}`;
  cartao.querySelector('.local').textContent =
    `Abrigo: ${item.abrigo.bairro} - ${item.abrigo.cidade}`;

  const botao = cartao.querySelector('.btn-fav');
  const ehFav = favoritos.has(item.id);
  botao.setAttribute('aria-pressed', String(ehFav));
  botao.textContent = ehFav ? '★ Favorito' : '☆ Favoritar';

  return cartao;
}

function mostrar() {
  const dadosForm = new FormData(filtros);
  const busca = (dadosForm.get('busca') ?? '').toLowerCase().trim();
  const categoria = dadosForm.get('categoria') ?? '';
  const ordem = dadosForm.get('ordem') ?? 'nome';
  const soVacinados = dadosForm.has('soVacinados');

  const visiveis = itens
    .filter((item) => {
      const textoBusca = `${item.nome} ${item.temperamento.join(' ')} ${item.abrigo.bairro}`.toLowerCase();
      return textoBusca.includes(busca);
    })
    .filter((item) => !categoria || item.categoria === categoria)
    .filter((item) => !soVacinados || item.vacinado)
    .toSorted((a, b) => {
      if (ordem === 'idade-asc') return a.idadeMeses - b.idadeMeses;
      if (ordem === 'idade-desc') return b.idadeMeses - a.idadeMeses;
      return a.nome.localeCompare(b.nome);
    });

  lista.replaceChildren(...visiveis.map(criarCartao));

  const somaIdades = visiveis.reduce((acc, item) => acc + item.idadeMeses, 0);
  const mediaIdade = visiveis.length > 0 ? (somaIdades / visiveis.length).toFixed(1) : 0;
  const totalVacinados = visiveis.reduce((acc, item) => acc + (item.vacinado ? 1 : 0), 0);

  resumo.textContent =
    `${visiveis.length} item(ns) encontrado(s) • Média de idade: ${mediaIdade} meses • ${totalVacinados} vacinado(s)`;

  if (visiveis.length === 0) {
    mensagemEstado.hidden = false;
    mensagemEstado.textContent = 'Nenhum item encontrado para os filtros selecionados.';
  } else {
    mensagemEstado.hidden = true;
    mensagemEstado.textContent = '';
  }
}

lista.addEventListener('click', (evento) => {
  const botao = evento.target.closest('.btn-fav');
  if (!botao) return;

  const id = Number(botao.closest('.cartao').dataset.id);
  if (favoritos.has(id)) {
    favoritos.delete(id);
  } else {
    favoritos.add(id);
  }

  localStorage.setItem('favoritos', JSON.stringify([...favoritos]));
  mostrar();
});

filtros.addEventListener('input', mostrar);
carregarDados();