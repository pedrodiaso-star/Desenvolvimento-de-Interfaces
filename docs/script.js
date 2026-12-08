const busca = document.querySelector('#busca');
const categorias = document.querySelectorAll('.categoria');
const vazio = document.querySelector('#vazio');
const botaoTopo = document.querySelector('#topo');

// Tira acentos para "brocolis" achar "Brócolis"
const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Busca
function atualizar() {
  const termo = normalizar(busca.value.trim());
  let total = 0;

  categorias.forEach((categoria) => {
    let visiveis = 0;

    categoria.querySelectorAll('.item').forEach((item) => {
      const mostrar = normalizar(item.textContent).includes(termo);
      item.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    categoria.hidden = visiveis === 0;
    total += visiveis;
  });

  vazio.hidden = total > 0;
}

busca.addEventListener('input', atualizar);

// Ler mais / ler menos
document.querySelectorAll('.ler-mais').forEach((botao) => {
  botao.addEventListener('click', () => {
    const aberto = botao.closest('.item').classList.toggle('aberto');
    botao.textContent = aberto ? 'Ler menos' : 'Ler mais';
    botao.setAttribute('aria-expanded', aberto);
  });
});

// Voltar ao topo
window.addEventListener('scroll', () => {
  botaoTopo.hidden = window.scrollY < 300;
});
botaoTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));