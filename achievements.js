(() => {
  const categories = [
    {
      id: 'geral',
      icon: '✦',
      title: 'Leitura geral',
      description: 'Marcos da sua trajetória, conforme a quantidade de livros concluídos.',
      status: 'Catálogo em preparação'
    },
    {
      id: 'generos',
      icon: '◇',
      title: 'Conquistas por gênero',
      description: 'Honrarias próprias para cada universo literário e suas diferentes jornadas.',
      status: '13 gêneros previstos'
    },
    {
      id: 'especiais',
      icon: '☆',
      title: 'Desafios especiais',
      description: 'Conquistas ligadas a desafios, metas e momentos marcantes de leitura.',
      status: 'Desafios em preparação'
    },
    {
      id: 'secretas',
      icon: '？',
      title: 'Conquistas secretas',
      description: 'Surpresas que serão reveladas conforme você avança na sua jornada.',
      status: 'Critérios ocultos'
    }
  ];

  let activeCategory = 'geral';

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function openAchievements() {
    page = 'metas';
    metasView = 'conquistas';
    activeGroup = null;
    activeCollectionId = null;
    window.render();
    window.scrollTo(0, 0);
  }

  function drawAchievements() {
    const host = document.getElementById('books');
    if (!host) return;

    const selected = categories.find(item => item.id === activeCategory) || categories[0];
    host.className = 'achievements-stage-one';
    host.innerHTML = `
      <section class="achievements-intro">
        <span class="achievements-eyebrow">SUA JORNADA LITERÁRIA</span>
        <h2>Conquistas</h2>
        <p>Um espaço para reunir cada marco da sua trajetória como leitor.</p>
        <div class="achievements-coming">Sistema de conquistas em desenvolvimento</div>
      </section>
      <nav class="achievements-categories" aria-label="Categorias de conquistas">
        ${categories.map(item => `
          <button type="button" data-achievement-category="${item.id}" class="${item.id === activeCategory ? 'active' : ''}">
            <span aria-hidden="true">${item.icon}</span>
            ${escapeHTML(item.title)}
          </button>
        `).join('')}
      </nav>
      <section class="achievements-category-panel">
        <div class="achievements-category-icon" aria-hidden="true">${selected.icon}</div>
        <div>
          <span class="achievements-eyebrow">CATEGORIA</span>
          <h3>${escapeHTML(selected.title)}</h3>
          <p>${escapeHTML(selected.description)}</p>
          <span class="achievements-category-status">${escapeHTML(selected.status)}</span>
        </div>
      </section>
      <p class="achievements-stage-note">Nesta etapa, estamos preparando a estrutura visual. Nenhuma conquista é desbloqueada ou altera seus dados ainda.</p>
    `;

    host.querySelectorAll('[data-achievement-category]').forEach(button => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.achievementCategory;
        drawAchievements();
      });
    });
  }

  function drawHomePreview() {
    const preview = document.getElementById('homeAchievementsPreview');
    if (!preview) return;
    preview.innerHTML = `
      <div class="home-achievements-heading">
        <div>
          <span class="achievements-eyebrow">SUA JORNADA</span>
          <h2>Últimas conquistas</h2>
          <p>As honrarias que você desbloquear aparecerão aqui.</p>
        </div>
        <span class="home-achievements-symbol" aria-hidden="true">🏆</span>
      </div>
      <div class="home-achievements-empty">Sua primeira conquista está à sua espera.</div>
      <button type="button" class="secondary home-achievements-link" id="homeAchievementsLink">Ver todas as conquistas</button>
    `;
    document.getElementById('homeAchievementsLink')?.addEventListener('click', openAchievements);
  }

  const style = document.createElement('style');
  style.textContent = `
    .achievements-stage-one{display:grid!important;gap:15px}
    .achievements-intro,.achievements-category-panel{padding:22px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}
    .achievements-eyebrow{font-size:10px;letter-spacing:1.8px;font-weight:800;color:var(--accent)}
    .achievements-intro h2{font:28px Georgia,serif;margin:8px 0 5px}
    .achievements-intro p,.achievements-category-panel p{font-size:13px;color:var(--muted);margin:0}
    .achievements-coming{display:inline-flex;margin-top:16px;padding:7px 11px;border:1px solid var(--line);border-radius:30px;color:var(--muted);font-size:11px}
    .achievements-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
    .achievements-categories button{display:flex;align-items:center;gap:9px;min-height:54px;padding:11px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--text);text-align:left;font-size:12px;font-weight:700}
    .achievements-categories button>span{font-size:20px;color:var(--accent)}
    .achievements-categories button.active{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}
    .achievements-category-panel{display:flex;align-items:flex-start;gap:15px}
    .achievements-category-icon{width:46px;height:46px;flex:0 0 46px;display:grid;place-items:center;border-radius:14px;background:color-mix(in srgb,var(--accent) 15%,var(--surface));color:var(--accent);font-size:25px}
    .achievements-category-panel h3{font:21px Georgia,serif;margin:5px 0}
    .achievements-category-status{display:inline-block;margin-top:13px;color:var(--accent);font-size:11px;font-weight:700}
    .achievements-stage-note{margin:0 2px;color:var(--muted);font-size:11px}
    #homeAchievementsPreview{margin:18px 0;padding:20px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}
    .home-achievements-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .home-achievements-heading h2{font:22px Georgia,serif;margin:5px 0}
    .home-achievements-heading p{font-size:12px;color:var(--muted);margin:0}
    .home-achievements-symbol{font-size:30px}
    .home-achievements-empty{margin:15px 0;padding:13px;border:1px dashed var(--line);border-radius:13px;color:var(--muted);font-size:12px}
    .home-achievements-link{width:100%}
    @media(max-width:760px){.achievements-categories{grid-template-columns:1fr 1fr}.achievements-intro,.achievements-category-panel{padding:17px}}
  `;
  document.head.appendChild(style);

  const dataTabs = document.getElementById('metasCategories');
  if (dataTabs && !dataTabs.querySelector('[data-metas-view="conquistas"]')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.metasView = 'conquistas';
    button.textContent = 'Conquistas';
    dataTabs.appendChild(button);
    button.addEventListener('click', () => {
      metasView = 'conquistas';
      activeGroup = null;
      window.render();
    });
  }

  const home = document.querySelector('.year-summary');
  if (home && !document.getElementById('homeAchievementsPreview')) {
    const preview = document.createElement('section');
    preview.id = 'homeAchievementsPreview';
    home.insertAdjacentElement('afterend', preview);
  }

  const originalRender = window.render;
  window.render = function() {
    originalRender();
    const isHome = page === 'inicio';
    const preview = document.getElementById('homeAchievementsPreview');
    if (preview) {
      preview.hidden = !isHome;
      preview.style.display = isHome ? '' : 'none';
    }
    drawHomePreview();

    if (page === 'metas' && metasView === 'conquistas') {
      document.getElementById('pageTitle').textContent = 'Dados da biblioteca';
      document.getElementById('toolbar').classList.add('hidden');
      document.getElementById('shelfTools').classList.add('hidden');
      document.getElementById('shelfCategories').classList.add('hidden');
      document.getElementById('addBtn').classList.add('hidden');
      drawAchievements();
    }
  };

  window.openAchievements = openAchievements;
  window.render();
})();