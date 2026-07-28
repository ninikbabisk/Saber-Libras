const courses = [
/*oque é libras*/
    {
        id: 'o-que-e-libras', cat: 'Fundamentos', gradient: 'linear-gradient(135deg,#2D7DD2,#1B4F8C)',
        title: 'O que é Libras?',
        desc: 'A Língua Brasileira de Sinais, sua história e o processo que levou ao seu reconhecimento como língua oficial da comunidade surda.',
        meta: ['Leitura rápida', 'Iniciante'], instr: 'Conceito e história', instrInitials: 'Lb', instrColor: '#2D7DD2',
        link: 'curso-oqlibras.html?c=alfabeto-libras'
    },
/*historia*/
    {
        id: 'comunidade-surda', cat: 'Cultura Surda', gradient: 'linear-gradient(135deg,#FFC93C,#C98A12)',
        title: 'Comunidade surda',
        desc: 'Cultura, identidade, desafios do dia a dia e os direitos garantidos por lei às pessoas surdas no Brasil.',
        meta: ['Leitura rápida', 'Iniciante'], instr: 'Cultura e direitos', instrInitials: 'CS', instrColor: '#0B2545',
        link: 'cursohist.html?c=cultura-surda'
    },
/*alfabeto*/
    {
        id: 'aprenda-libras', cat: 'Prática', gradient: 'linear-gradient(135deg,#2B8CD6,#155A8A)',
        title: 'Aprenda Libras',
        desc: 'Alfabeto manual, números, saudações e sinais básicos para dar os primeiros passos hoje mesmo.',
        meta: ['Vídeos e imagens', 'Iniciante'], instr: 'Alfabeto e sinais', instrInitials: 'AL', instrColor: '#2B8CD6',
        link: 'curso-alfa.html?c=alfabeto-libras'
    },
/*quiz*/
    {
        id: 'quiz-interativo', cat: 'Interativo', gradient: 'linear-gradient(135deg,#1B4F8C,#4A6079)',
        title: 'Quiz interativo',
        desc: 'Teste o que você já sabe sobre Libras com perguntas rápidas e descubra sua pontuação na hora.',
        meta: ['4 perguntas', 'Todos os níveis'], instr: 'Teste seus conhecimentos', instrInitials: 'Q', instrColor: '#1B4F8C',
        link: 'quiz.html'
    },
/*glossario*/
    {
        id: 'glossario', cat: 'Referência', gradient: 'linear-gradient(135deg,#2B8CD6,#FFC93C)',
        title: 'Glossário',
        desc: 'Principais termos relacionados à Libras, inclusão e acessibilidade, explicados de forma simples.',
        meta: ['Consulta rápida', 'Todos os níveis'], instr: 'Termos e definições', instrInitials: 'Gl', instrColor: '#2B8CD6',
        link: 'glossario.html'
    },
/*links*/
    {
        id: 'recursos', cat: 'Links úteis', gradient: 'linear-gradient(135deg,#2D7DD2,#FFC93C)',
        title: 'Recursos',
        desc: 'Links úteis para continuar aprendendo Libras fora do Saber Libras: dicionários, apps e materiais gratuitos.',
        meta: ['Links externos', 'Todos os níveis'], instr: 'Links e materiais', instrInitials: 'Rc', instrColor: '#2D7DD2',
        link: 'links.html'
    }
];

const grid = document.getElementById('coursesGrid');
const emptyState = document.getElementById('emptyState');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const pills = document.querySelectorAll('.pill');

let activeCat = 'todos';
let query = '';

function renderCard(c) {
    return `
      <div class="course-card" tabindex="0" role="link"
           onclick="window.location.href='${c.link}'"
           onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.location.href='${c.link}';}">
        <div class="course-thumb" style="background:${c.gradient};">
          <span class="tag">${c.cat}</span>
        </div>
        <div class="course-body">
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <div class="course-meta">${c.meta.map(m => `<span>${m}</span>`).join('')}</div>
          <div class="course-foot">
            <div class="instr">
              <div class="avatar" style="background:${c.instrColor};">${c.instrInitials}</div>
              ${c.instr}
            </div>
          </div>
        </div>
      </div>`;
}

function render() {
    const q = query.trim().toLowerCase();
    const filtered = courses.filter(c => {
        const matchCat = activeCat === 'todos' || c.cat === activeCat;
        const matchQuery = !q || c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q);
        return matchCat && matchQuery;
    });

    grid.innerHTML = filtered.map(renderCard).join('');
    emptyState.style.display = filtered.length ? 'none' : 'block';
    resultsCount.textContent = filtered.length === 1 ? '1 resultado encontrado' : `${filtered.length} resultados encontrados`;
}

pills.forEach(p => {
    p.addEventListener('click', () => {
        pills.forEach(x => x.classList.remove('active'));
        p.classList.add('active');
        activeCat = p.dataset.cat;
        render();
    });
});

searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    render();
});

const burger = document.getElementById('burgerBtn');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => links.classList.toggle('open'));

render();