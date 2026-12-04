(() => {
  const STORAGE_KEY = 'minha-biblioteca-conquistas-v1';
  const milestoneBase = [
    { id: 'livros-1', count: 1, title: 'Leitor Iniciado', description: 'A primeira obra concluída abre as portas da sua jornada literária.', honor: 'Primeira Honraria' },
    { id: 'livros-5', count: 5, title: 'Escudeiro das Letras', description: 'Cinco histórias concluídas firmam seus primeiros passos entre os leitores.', honor: 'Distinção de Leitura' },
    { id: 'livros-10', count: 10, title: 'Cavaleiro da Leitura', description: 'Dez obras concluídas demonstram dedicação à sua jornada.', honor: 'Ordem das Letras' },
    { id: 'livros-15', count: 15, title: 'Guardião das Histórias', description: 'Quinze livros passam a integrar sua trajetória literária.', honor: 'Mérito Literário' },
    { id: 'livros-25', count: 25, title: 'Barão das Letras', description: 'Um quarto de centena de obras concluídas merece reconhecimento.', honor: 'Título de Nobreza' },
    { id: 'livros-50', count: 50, title: 'Conde dos Livros', description: 'Cinquenta histórias concluídas consolidam sua presença neste universo.', honor: 'Alta Distinção' },
    { id: 'livros-75', count: 75, title: 'Visconde da Biblioteca', description: 'Setenta e cinco obras marcam uma coleção de experiências literárias.', honor: 'Honraria da Biblioteca' },
    { id: 'livros-100', count: 100, title: 'Marquês do Conhecimento', description: 'A centésima leitura representa um marco grandioso.', honor: 'Grande Mérito' },
    { id: 'livros-150', count: 150, title: 'Duque das Narrativas', description: 'Cento e cinquenta livros concluídos ampliam seu legado de leitura.', honor: 'Ordem de Excelência' },
    { id: 'livros-200', count: 200, title: 'Grão-Duque da Leitura', description: 'Duzentas obras concluídas representam uma trajetória extraordinária.', honor: 'Grã-Cruz Literária' },
    { id: 'livros-300', count: 300, title: 'Mestre da Biblioteca', description: 'Trezentos livros concluídos formam um legado de grande alcance.', honor: 'Comenda Literária' },
    { id: 'livros-500', count: 500, title: 'Lorde das Narrativas', description: 'Quinhentas obras concluídas celebram uma dedicação excepcional.', honor: 'Distinção Suprema' },
    { id: 'livros-750', count: 750, title: 'Grande Chanceler das Letras', description: 'Setecentos e cinquenta livros representam uma conquista monumental.', honor: 'Chancelaria das Letras' },
    { id: 'livros-1000', count: 1000, title: 'Lenda Literária', description: 'Mil livros concluídos entram para a história da sua biblioteca.', honor: 'Legado Milenar' }
  ];

  function getMilestones() {
    const count = completedBooksCount();
    const limit = Math.max(1500, Math.ceil((count + 1) / 500) * 500);
    const extended = [];
    for (let value = 1500; value <= limit; value += 500) {
      extended.push({ id: 'livros-' + value, count: value, title: 'Lenda Literária ' + value.toLocaleString('pt-BR'), description: value.toLocaleString('pt-BR') + ' livros concluídos ampliam ainda mais seu legado de leitura.', honor: 'Legado Literário' });
    }
    return milestoneBase.concat(extended);
  }

  const categories = [
    { id: 'geral', icon: '✦', title: 'Leitura geral', description: 'Marcos da sua trajetória, conforme a quantidade de livros concluídos.' },
    { id: 'generos', icon: '◇', title: 'Conquistas por gênero', description: 'Honrarias próprias para cada universo literário e suas diferentes jornadas.', status: 'Próxima etapa' },
    { id: 'especiais', icon: '☆', title: 'Desafios especiais', description: 'Conquistas ligadas a desafios, metas e momentos marcantes de leitura.' },
    { id: 'secretas', icon: '？', title: 'Conquistas secretas', description: 'Surpresas que serão reveladas conforme você avança na sua jornada.' }
  ];


  const genreCatalog = [
    {id:'romance',name:'Romance',theme:'Laços, sentimentos e eternidade',honors:['Pacto das Letras','Laço de Palavras','Aliança Literária','Arquivo dos Sentimentos','Legado das Histórias','Ordem dos Eternos']},
    {id:'fantasia',name:'Fantasia',theme:'Ordem Arcana',honors:['Iniciado da Ordem Arcana','Aprendiz das Artes Arcanas','Portador do Grimório','Mestre das Runas','Arquimago dos Sete Reinos','Soberano da Ordem Arcana']},
    {id:'ficcao-cientifica',name:'Ficção científica',theme:'Origem, estrelas e universo',honors:['Sinal de Origem','Código Estelar','Rota Interestelar','Arquivo Cósmico','Conselho Galáctico','Legado Universal'],aliases:['ficcao cientifica','ficção científica','sci-fi','science fiction']},
    {id:'suspense',name:'Suspense',theme:'A Arte da Investigação',honors:['O Primeiro Caso','Rastros de uma Verdade Oculta','A Revelação das Pistas','O Desvendamento do Mistério','A Desmascaração do Culpado','Mestre da Investigação']},
    {id:'terror',name:'Terror',theme:'O Reino dos Pesadelos',honors:['O Primeiro Pesadelo','Ecos da Escuridão','O Despertar do Medo','O Encontro com o Sobrenatural','Sobrevivente do Horror','Mestre dos Pesadelos']},
    {id:'distopia',name:'Distopia',theme:'A Queda do Sistema',honors:['O Início da Resistência','A Descoberta da Verdade','O Despertar da Rebelião','A Queda do Sistema','A Voz dos Oprimidos','A Liberdade Reconquistada']},
    {id:'aventura',name:'Aventura',theme:'A Grande Expedição',honors:['O Chamado da Aventura','A Partida para o Desconhecido','A Travessia dos Perigos','A Descoberta de Territórios Inexplorados','A Conquista do Tesouro Perdido','A Grande Expedição']},
    {id:'biografia',name:'Biografia e autobiografia',theme:'Origem, vidas e memórias',honors:['Registro de Origem','Arquivo de Vidas','Memória Documentada','Legado Humano','Galeria de Trajetórias','Patrimônio de Histórias'],aliases:['biografia','autobiografia']},
    {id:'desenvolvimento-pessoal',name:'Desenvolvimento pessoal',theme:'Partida, evolução e crescimento',honors:['Ponto de Partida','Marco de Evolução','Código da Mudança','Arquitetura do Saber','Ordem da Evolução','Legado de Crescimento']},
    {id:'autoajuda',name:'Autoajuda',theme:'O Caminho Interior',honors:['O Primeiro Ato de Coragem','A Reconquista da Confiança','O Encontro com a Própria Força','A Arte de Recomeçar','A Conquista da Serenidade','A Paz com o Próprio Caminho']},
    {id:'ensaios-cronicas',name:'Ensaios e crônicas',theme:'A Arte das Palavras',honors:['O Olhar sobre o Cotidiano','A Arte da Observação','Fragmentos da Existência','Reflexões sobre o Mundo','A Palavra que Eterniza','A Crônica de uma Época'],aliases:['ensaios','cronicas','crônicas']},
    {id:'tecnicos-academicos',name:'Livros técnicos e acadêmicos',theme:'Mérito do Saber',honors:['O Primeiro Conhecimento','A Busca pelo Saber','A Exploração do Conhecimento','O Domínio dos Fundamentos','A Maestria do Conhecimento','A Consagração Intelectual'],aliases:['livros tecnicos','livros técnicos','tecnico','técnico','academico','acadêmico']},
    {id:'religioso-espiritualidade',name:'Religioso e espiritualidade',theme:'Caminhos da Fé',honors:['O Despertar da Fé','A Busca pela Luz','O Caminho da Devoção','A Revelação do Sagrado','A Sabedoria Espiritual','A Plenitude da Fé'],aliases:['religioso','espiritualidade','religioso e espiritualidade']}
  ];
  const genreMilestones = [1,5,10,15,25,50];

  const specialCatalog = [
    {id:'maratona-3',title:'Leitor de Maratona',description:'Conclua 3 livros no mesmo mês.',criteria:'3 livros finalizados em um único mês.',test:()=>monthlyCompletedMaximum()>=3},
    {id:'folego-5',title:'Fôlego Literário',description:'Conclua 5 livros no mesmo mês.',criteria:'5 livros finalizados em um único mês.',test:()=>monthlyCompletedMaximum()>=5},
    {id:'explorador-5',title:'Explorador de Gêneros',description:'Conclua livros de 5 gêneros literários principais diferentes.',criteria:'5 gêneros distintos entre os livros concluídos.',test:()=>allCompletedGenres().size>=5},
    {id:'espirito-versatil-10',title:'Espírito Versátil',description:'Amplie sua jornada por 10 gêneros literários principais.',criteria:'10 gêneros distintos entre os livros concluídos.',test:()=>allCompletedGenres().size>=10},
    {id:'meta-cumprida',title:'Meta Cumprida',description:'Alcance sua meta anual de leitura.',criteria:'Atingir a meta anual configurada para o ano atual.',test:()=>completedInYear(new Date().getFullYear())>=Math.max(1,Number(goal)||12)},
    {id:'alem-expectativas',title:'Além das Expectativas',description:'Ultrapasse sua meta anual de leitura.',criteria:'Concluir mais livros do que a meta anual configurada.',test:()=>completedInYear(new Date().getFullYear())>Math.max(1,Number(goal)||12)},
    {id:'primeira-leitura-ano',title:'Primeira Leitura do Ano',description:'Registre uma atividade de leitura em 1º de janeiro.',criteria:'Ter ao menos um registro de leitura em 1º de janeiro.',test:()=>hasActivityOnMonthDay('01-01')},
    {id:'ultima-pagina-ano',title:'Última Página do Ano',description:'Finalize um livro em 31 de dezembro.',criteria:'Concluir um livro com data de finalização em 31 de dezembro.',test:()=>completedBooks().some(book=>/^\d{4}-12-31$/.test(String(book.finishDate||'')))}
  ];

  const secretCatalog = [
    {id:'entre-mundos',title:'Entre Mundos',description:'Explore cinco gêneros literários diferentes em um mesmo mês.',criteria:'Concluir livros de 5 gêneros distintos no mesmo mês.',test:()=>monthlyGenreVarietyMaximum()>=5},
    {id:'lealdade-a-saga',title:'Lealdade à Saga',description:'Conclua três livros pertencentes à mesma série.',criteria:'3 livros concluídos de uma mesma série.',test:()=>seriesBookMaximum()>=3},
    {id:'leitor-das-madrugadas',title:'Leitor das Madrugadas',description:'Registre suas leituras em diferentes períodos do dia.',criteria:'Registrar leituras em pelo menos 3 períodos diferentes do dia.',test:()=>readingDayParts().size>=3},
    {id:'nenhuma-historia-abandonada',title:'Nenhuma História Abandonada',description:'Conclua cinco livros consecutivos sem abandonar uma leitura.',criteria:'Concluir 5 livros diferentes em sequência, sem abandonar nenhum entre eles.',test:()=>Boolean(achievementState?.secretProgress?.consecutiveBookIds?.length>=5)}
  ];

  function completedBooks() {
    return Array.isArray(books) ? books.filter(book => book && book.status === 'Lido') : [];
  }
  function completedInYear(year) {
    return completedBooks().filter(book => String(book.finishDate||'').slice(0,4) === String(year)).length;
  }
  function monthlyCompletedMaximum() {
    const counts = {};
    completedBooks().forEach(book => {
      const date = String(book.finishDate||'');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
      const month = date.slice(0,7);
      counts[month] = (counts[month]||0)+1;
    });
    return Math.max(0,...Object.values(counts));
  }
  function allCompletedGenres() {
    const found = new Set();
    completedBooks().forEach(book => {
      genreCatalog.forEach(genre => {
        if (bookHasGenre(book, genre)) found.add(genre.id);
      });
    });
    return found;
  }

  function monthlyGenreVarietyMaximum() {
    const months = {};
    completedBooks().forEach(book => {
      const date = String(book.finishDate || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
      const month = date.slice(0,7);
      if (!months[month]) months[month] = new Set();
      genreCatalog.forEach(genre => {
        if (bookHasGenre(book, genre)) months[month].add(genre.id);
      });
    });
    return Math.max(0, ...Object.values(months).map(genres => genres.size));
  }

  function seriesBookMaximum() {
    const counts = {};
    completedBooks().forEach(book => {
      const series = String(book.series || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      if (series) counts[series] = (counts[series] || 0) + 1;
    });
    return Math.max(0, ...Object.values(counts));
  }

  function readingDayParts() {
    const timestamps = new Set();
    (Array.isArray(books) ? books : []).forEach(book => {
      (Array.isArray(book.readingJournal) ? book.readingJournal : []).forEach(entry => {
        const value = Number(entry?.createdAt);
        if (Number.isFinite(value) && value > 0) timestamps.add(value);
      });
      (Array.isArray(book.progressHistory) ? book.progressHistory : []).forEach(entry => {
        const value = Number(entry?.createdAt);
        if (Number.isFinite(value) && value > 0) timestamps.add(value);
      });
    });
    const parts = new Set();
    timestamps.forEach(value => {
      const hour = new Date(value).getHours();
      if (hour >= 5 && hour < 12) parts.add('manha');
      else if (hour >= 12 && hour < 18) parts.add('tarde');
      else if (hour >= 18 && hour < 24) parts.add('noite');
      else parts.add('madrugada');
    });
    return parts;
  }

  function syncSecretReadingStreak() {
    if (!achievementState.secretProgress) {
      achievementState.secretProgress = {
        bookStatuses: Object.fromEntries((Array.isArray(books) ? books : []).filter(book => book?.id).map(book => [String(book.id), String(book.status || '')])),
        consecutiveBookIds: []
      };
      return true;
    }
    const progress = achievementState.secretProgress;
    if (!progress.bookStatuses || typeof progress.bookStatuses !== 'object') progress.bookStatuses = {};
    if (!Array.isArray(progress.consecutiveBookIds)) progress.consecutiveBookIds = [];
    let changed = false;
    (Array.isArray(books) ? books : []).forEach(book => {
      if (!book?.id) return;
      const id = String(book.id);
      const currentStatus = String(book.status || '');
      const previousStatus = progress.bookStatuses[id];
      if (currentStatus === 'Abandonado' && previousStatus !== 'Abandonado') {
        progress.consecutiveBookIds = [];
        changed = true;
      } else if (currentStatus === 'Lido' && previousStatus !== 'Lido' && !progress.consecutiveBookIds.includes(id)) {
        progress.consecutiveBookIds.push(id);
        changed = true;
      }
      if (previousStatus !== currentStatus) {
        progress.bookStatuses[id] = currentStatus;
        changed = true;
      }
    });
    return changed;
  }
  function hasActivityOnMonthDay(monthDay) {
    return (Array.isArray(books)?books:[]).some(book => {
      const journal = Array.isArray(book.readingJournal)?book.readingJournal:[];
      const progress = Array.isArray(book.progressHistory)?book.progressHistory:[];
      return journal.concat(progress).some(entry => String(entry?.date||'').slice(5)===monthDay);
    });
  }

  function drawSecretAchievements() {
    const unlocked = achievementState.secretUnlocked || {};
    const cards = secretCatalog.map(item => {
      const record = unlocked[item.id];
      const isUnlocked = Boolean(record);
      return '<article class="achievement-card ' + (isUnlocked ? 'is-unlocked' : 'is-locked') + '">' +
        '<div class="achievement-emblem" aria-hidden="true">' + (isUnlocked ? '✦' : '？') + '</div>' +
        '<div class="achievement-card-content"><div class="achievement-card-top"><span>HONRARIA OCULTA</span><span>' + (isUnlocked ? 'Desbloqueada' : 'Segredo preservado') + '</span></div>' +
        '<h3>' + (isUnlocked ? escapeHTML(item.title) : 'Conquista secreta') + '</h3>' +
        '<p>' + (isUnlocked ? escapeHTML(item.description) : 'Uma honraria ainda desconhecida aguarda ser descoberta.') + '</p>' +
        '<div class="achievement-card-bottom"><strong>' + (isUnlocked ? escapeHTML(item.criteria) : 'Nome e critério ocultos') + '</strong>' +
        (isUnlocked ? '<time>' + formatDate(record.unlockedAt) + '</time>' : '') + '</div></div></article>';
    }).join('');
    const count = secretCatalog.filter(item => unlocked[item.id]).length;
    return '<section class="achievements-intro"><span class="achievements-eyebrow">CONQUISTAS SECRETAS</span><h2>Além do conhecido</h2><p>Algumas honrarias só se revelam quando são conquistadas. Continue sua jornada para descobrir cada uma delas.</p></section>' +
      '<section class="achievement-progress-panel"><div class="achievement-progress-heading"><div><span class="achievements-eyebrow">SEGREDOS REVELADOS</span><h3>' + count + ' de ' + secretCatalog.length + ' conquistas descobertas</h3></div><span class="achievement-progress-symbol" aria-hidden="true">？</span></div></section>' +
      '<div class="achievement-list">' + cards + '</div>';
  }

  function drawSpecialAchievements() {
    const unlocked = achievementState.specialUnlocked || {};
    const cards = specialCatalog.map(item => {
      const record = unlocked[item.id];
      const isUnlocked = Boolean(record);
      return '<article class="achievement-card ' + (isUnlocked ? 'is-unlocked' : 'is-locked') + '">' +
        '<div class="achievement-emblem" aria-hidden="true">' + (isUnlocked ? '✦' : '◇') + '</div>' +
        '<div class="achievement-card-content"><div class="achievement-card-top"><span>DESAFIO ESPECIAL</span><span>' + (isUnlocked ? 'Desbloqueada' : 'Bloqueada') + '</span></div>' +
        '<h3>' + escapeHTML(item.title) + '</h3><p>' + escapeHTML(item.description) + '</p>' +
        '<div class="achievement-card-bottom"><strong>' + escapeHTML(item.criteria) + '</strong>' +
        (isUnlocked ? '<time>' + formatDate(record.unlockedAt) + '</time>' : '') + '</div></div></article>';
    }).join('');
    const count = specialCatalog.filter(item => unlocked[item.id]).length;
    return '<section class="achievements-intro"><span class="achievements-eyebrow">DESAFIOS ESPECIAIS</span><h2>Marcos da sua jornada</h2><p>Conquistas ligadas ao ritmo, à variedade e aos momentos marcantes das suas leituras.</p></section>' +
      '<section class="achievement-progress-panel"><div class="achievement-progress-heading"><div><span class="achievements-eyebrow">SEU PROGRESSO</span><h3>' + count + ' de ' + specialCatalog.length + ' desafios conquistados</h3></div><span class="achievement-progress-symbol" aria-hidden="true">☆</span></div></section>' +
      '<div class="achievement-list">' + cards + '</div>';
  }
  let activeGenreId = 'romance';
  function normalizeGenre(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  }
  function bookHasGenre(book, genre) {
    const values = String(book.genre || '').split(/[,;|/]+/).map(normalizeGenre).filter(Boolean);
    const accepted = [genre.name, ...(genre.aliases || [])].map(normalizeGenre);
    return values.some(value => accepted.includes(value));
  }
  function genreBookCount(genre) {
    return Array.isArray(books) ? books.filter(book => book && book.status === 'Lido' && bookHasGenre(book, genre)).length : 0;
  }
  function genreAchievementId(genre, count) { return 'genero-' + genre.id + '-' + count; }
  function drawGenreAchievements() {
    const selected = genreCatalog.find(item => item.id === activeGenreId) || genreCatalog[0];
    const count = genreBookCount(selected);
    const unlocked = genreMilestones.filter(value => achievementState.genresUnlocked[genreAchievementId(selected,value)]);
    const next = genreMilestones.find(value => value > count);
    const cards = selected.honors.map((honor,index) => {
      const threshold = genreMilestones[index];
      const record = achievementState.genresUnlocked[genreAchievementId(selected,threshold)];
      const isUnlocked = Boolean(record);
      return '<article class="achievement-card ' + (isUnlocked ? 'is-unlocked' : 'is-locked') + '">' +
        '<div class="achievement-emblem" aria-hidden="true">' + (isUnlocked ? '✦' : '◇') + '</div>' +
        '<div class="achievement-card-content"><div class="achievement-card-top"><span>' + escapeHTML(selected.theme) + '</span><span>' + (isUnlocked ? 'Desbloqueada' : 'Bloqueada') + '</span></div>' +
        '<h3>' + escapeHTML(honor) + '</h3><p>Conclua ' + threshold + (threshold === 1 ? ' livro' : ' livros') + ' de ' + escapeHTML(selected.name) + ' para receber esta honraria.</p>' +
        '<div class="achievement-card-bottom"><strong>' + threshold + (threshold === 1 ? ' livro concluído' : ' livros concluídos') + '</strong>' +
        (isUnlocked ? '<time>' + formatDate(record.unlockedAt) + '</time>' : '') + '</div></div></article>';
    }).join('');
    const selector = '<div class="genre-achievement-selector">' + genreCatalog.map(item =>
      '<button type="button" data-achievement-genre="' + item.id + '" class="' + (item.id === selected.id ? 'active' : '') + '">' + escapeHTML(item.name) + '</button>'
    ).join('') + '</div>';
    const progress = '<section class="achievement-progress-panel"><div class="achievement-progress-heading"><div><span class="achievements-eyebrow">' + escapeHTML(selected.theme) + '</span><h3>' + count + ' ' + (count === 1 ? 'livro concluído' : 'livros concluídos') + '</h3></div><span class="achievement-progress-symbol" aria-hidden="true">✦</span></div>' +
      (next ? '<p>Faltam <strong>' + (next-count) + '</strong> ' + (next-count === 1 ? 'livro' : 'livros') + ' para <strong>' + escapeHTML(selected.honors[genreMilestones.indexOf(next)]) + '</strong>.</p><div class="achievement-progress-track"><span style="width:' + Math.min(100,count/next*100) + '%"></span></div>' :
      '<p>Você conquistou todas as honrarias deste gênero. Sua jornada continua!</p>') +
      '<div class="achievement-progress-foot"><span>' + unlocked.length + ' de 6 honrarias desbloqueadas</span><span>Próximo marco: ' + (next || '50+') + '</span></div></section>';
    return '<section class="achievements-intro"><span class="achievements-eyebrow">CONQUISTAS POR GÊNERO</span><h2>' + escapeHTML(selected.name) + '</h2><p>Seis honrarias inspiradas em ' + escapeHTML(selected.theme) + '.</p></section>' + selector + progress + '<div class="achievement-list">' + cards + '</div>';
  }
  function getAllUnlocked() {
    return getUnlocked().concat(genreCatalog.flatMap(genre => genreMilestones.map(value => {
      const record = achievementState.genresUnlocked[genreAchievementId(genre,value)];
      if (!record) return null;
      return {title:genre.honors[genreMilestones.indexOf(value)],count:value,unlockedAt:record.unlockedAt,genreName:genre.name};
    }).filter(Boolean))).concat(specialCatalog.filter(item => achievementState.specialUnlocked[item.id]).map(item => ({title:item.title,count:null,unlockedAt:achievementState.specialUnlocked[item.id].unlockedAt,special:true}))).concat(secretCatalog.filter(item => achievementState.secretUnlocked[item.id]).map(item => ({title:item.title,count:null,unlockedAt:achievementState.secretUnlocked[item.id].unlockedAt,secret:true}))).sort((a,b) => String(b.unlockedAt).localeCompare(String(a.unlockedAt))).slice(0,3);
  }

  let activeCategory = 'geral';
    let achievementState = null;
  let stateLoaded = false;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function completedBooksCount() {
    return Array.isArray(books) ? books.filter(book => book && book.status === 'Lido').length : 0;
  }

  function saveAchievementState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(achievementState));
    } catch (error) {
      console.warn('Não foi possível salvar as conquistas neste aparelho.', error);
    }
  }

  function loadAchievementState() {
    if (stateLoaded) return;
    stateLoaded = true;
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (stored && typeof stored === 'object' && stored.unlocked && typeof stored.unlocked === 'object') {
        achievementState = { version: 1, initialized: true, unlocked: stored.unlocked, genresUnlocked: stored.genresUnlocked || {}, specialUnlocked: stored.specialUnlocked || {}, secretUnlocked: stored.secretUnlocked || {}, secretProgress: stored.secretProgress || null };
        return;
      }
    } catch (error) {
      console.warn('Não foi possível ler o registro de conquistas.', error);
    }
    const count = completedBooksCount();
    const now = new Date().toISOString();
    const unlocked = {};
    getMilestones().forEach(item => {
      if (count >= item.count) unlocked[item.id] = { unlockedAt: now, completedCount: count };
    });
    achievementState = { version: 1, initialized: true, unlocked, genresUnlocked: {}, specialUnlocked: {}, secretUnlocked: {}, secretProgress: null };
    saveAchievementState();
  }

  function syncAchievements() {
    loadAchievementState();
    const count = completedBooksCount();
    let changed = false;
    getMilestones().forEach(item => {
      if (count >= item.count && !achievementState.unlocked[item.id]) {
        achievementState.unlocked[item.id] = { unlockedAt: new Date().toISOString(), completedCount: count };
        changed = true;
      }
    });
    if (!achievementState.genresUnlocked) achievementState.genresUnlocked = {};
    if (!achievementState.specialUnlocked) achievementState.specialUnlocked = {};
    if (!achievementState.secretUnlocked) achievementState.secretUnlocked = {};
    if (syncSecretReadingStreak()) changed = true;
    genreCatalog.forEach(genre => {
      const genreCount = genreBookCount(genre);
      genreMilestones.forEach(value => {
        const id = genreAchievementId(genre,value);
        if (genreCount >= value && !achievementState.genresUnlocked[id]) {
          achievementState.genresUnlocked[id] = { unlockedAt: new Date().toISOString(), completedCount: genreCount };
          changed = true;
        }
      });
    });
    specialCatalog.forEach(item => {
      if (!achievementState.specialUnlocked[item.id] && item.test()) {
        achievementState.specialUnlocked[item.id] = { unlockedAt: new Date().toISOString() };
        changed = true;
      }
    });
    secretCatalog.forEach(item => {
      if (!achievementState.secretUnlocked[item.id] && item.test()) {
        achievementState.secretUnlocked[item.id] = { unlockedAt: new Date().toISOString() };
        changed = true;
      }
    });
    if (changed) saveAchievementState();
  }

  function getUnlocked() {
    syncAchievements();
    return getMilestones().filter(item => achievementState.unlocked[item.id])
      .map(item => Object.assign({}, item, achievementState.unlocked[item.id]))
      .sort((a, b) => String(b.unlockedAt).localeCompare(String(a.unlockedAt)) || b.count - a.count);
  }

  function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
  }

  function progressToNext(count) {
    return getMilestones().find(item => item.count > count) || null;
  }

  function openAchievements() {
    page = 'metas';
    metasView = 'conquistas';
    activeGroup = null;
    activeCollectionId = null;
    window.render();
    window.scrollTo(0, 0);
  }

  function drawGeneralAchievements() {
    const count = completedBooksCount();
    const unlocked = getUnlocked();
    const next = progressToNext(count);
    const cards = getMilestones().map(item => {
      const record = achievementState.unlocked[item.id];
      const isUnlocked = Boolean(record);
      return '<article class="achievement-card ' + (isUnlocked ? 'is-unlocked' : 'is-locked') + '">' +
        '<div class="achievement-emblem" aria-hidden="true">' + (isUnlocked ? '✦' : '◇') + '</div>' +
        '<div class="achievement-card-content"><div class="achievement-card-top"><span>' + escapeHTML(item.honor) + '</span><span>' + (isUnlocked ? 'Desbloqueada' : 'Bloqueada') + '</span></div>' +
        '<h3>' + escapeHTML(item.title) + '</h3><p>' + escapeHTML(item.description) + '</p>' +
        '<div class="achievement-card-bottom"><strong>' + item.count + ' ' + (item.count === 1 ? 'livro concluído' : 'livros concluídos') + '</strong>' +
        (isUnlocked ? '<time>' + formatDate(record.unlockedAt) + '</time>' : '') + '</div></div></article>';
    }).join('');

    const progressPanel = '<section class="achievement-progress-panel"><div class="achievement-progress-heading">' +
      '<div><span class="achievements-eyebrow">MARCO ATUAL</span><h3>' + count + ' ' + (count === 1 ? 'livro concluído' : 'livros concluídos') + '</h3></div>' +
      '<span class="achievement-progress-symbol" aria-hidden="true">🏆</span></div>' +
      (next ? '<p>Faltam <strong>' + (next.count - count) + '</strong> ' + (next.count - count === 1 ? 'livro' : 'livros') + ' para <strong>' + escapeHTML(next.title) + '</strong>.</p>' +
      '<div class="achievement-progress-track"><span style="width:' + Math.min(100, count / next.count * 100) + '%"></span></div>' :
      '<p>Você alcançou todos os marcos desta escala. Seu legado continua crescendo!</p>') +
      '<div class="achievement-progress-foot"><span>' + unlocked.length + ' de ' + getMilestones().length + ' honrarias desbloqueadas</span><span>Próximo marco: ' + (next ? next.count : '1.000+') + '</span></div></section>';
    return progressPanel + '<div class="achievement-list">' + cards + '</div>';
  }

  function drawAchievements() {
    const host = document.getElementById('books');
    if (!host) return;
    const selected = categories.find(item => item.id === activeCategory) || categories[0];
    const content = selected.id === 'geral'
      ? drawGeneralAchievements()
      : selected.id === 'generos'
        ? drawGenreAchievements()
        : selected.id === 'especiais'
          ? drawSpecialAchievements()
        : selected.id === 'secretas'
          ? drawSecretAchievements()
          : '<section class="achievements-category-panel"><div class="achievements-category-icon" aria-hidden="true">' + selected.icon + '</div><div><span class="achievements-eyebrow">CATEGORIA</span><h3>' + escapeHTML(selected.title) + '</h3><p>' + escapeHTML(selected.description) + '</p><span class="achievements-category-status">' + escapeHTML(selected.status) + '</span></div></section>';
    host.className = 'achievements-stage-two';
    host.innerHTML = '<section class="achievements-intro"><span class="achievements-eyebrow">SUA JORNADA LITERÁRIA</span><h2>Conquistas</h2><p>Honrarias conquistadas ao longo da sua trajetória como leitor.</p></section>' +
      '<nav class="achievements-categories" aria-label="Categorias de conquistas">' +
      categories.map(item => '<button type="button" data-achievement-category="' + item.id + '" class="' + (item.id === activeCategory ? 'active' : '') + '"><span aria-hidden="true">' + item.icon + '</span>' + escapeHTML(item.title) + '</button>').join('') +
      '</nav>' + content +
      '<p class="achievements-stage-note">As honrarias consideram apenas livros marcados como Lido. Para desafios baseados em datas, é usada a data de conclusão registrada no livro. O registro das conquistas é independente dos dados da biblioteca.</p>';
    host.querySelectorAll('[data-achievement-genre]').forEach(button => button.addEventListener('click', () => { activeGenreId = button.dataset.achievementGenre; drawAchievements(); }));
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
    const unlocked = getAllUnlocked();
    const count = completedBooksCount();
    const items = unlocked.map(item => '<div class="home-achievement-item"><span aria-hidden="true">✦</span><div><strong>' + escapeHTML(item.title) + '</strong><small>' + (item.genreName ? escapeHTML(item.genreName) + ' · ' : '') + (item.secret ? 'Conquista secreta' : item.special ? 'Desafio especial' : item.count + ' ' + (item.count === 1 ? 'livro concluído' : 'livros concluídos')) + '</small></div><time>' + formatDate(item.unlockedAt) + '</time></div>').join('');
    preview.innerHTML = '<div class="home-achievements-heading"><div><span class="achievements-eyebrow">SUA JORNADA</span><h2>Últimas conquistas</h2><p>As honrarias mais recentes da sua biblioteca.</p></div><span class="home-achievements-symbol" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4h8v3.5a4 4 0 0 1-8 0V4ZM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4-.5V17m-4 3h8m-7-3h6v3H9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>' +
      (unlocked.length ? '<div class="home-achievements-list">' + items + '</div>' : '<div class="home-achievements-empty">' + (count ? 'Sua primeira honraria está próxima.' : 'Sua primeira conquista está à sua espera.') + '</div>') +
      '<button type="button" class="secondary home-achievements-link" id="homeAchievementsLink">Ver todas as conquistas</button>';
    document.getElementById('homeAchievementsLink')?.addEventListener('click', openAchievements);
  }

  const style = document.createElement('style');
  style.textContent = [
    '.achievements-stage-two{display:grid!important;gap:15px}',
    '.achievements-intro,.achievement-progress-panel,.achievements-category-panel{padding:22px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}',
    '.achievements-eyebrow{font-size:10px;letter-spacing:1.8px;font-weight:800;color:var(--accent)}',
    '.achievements-intro h2{font:28px Georgia,serif;margin:8px 0 5px}',
    '.achievements-intro p,.achievements-category-panel p{font-size:13px;color:var(--muted);margin:0}',
    '.achievements-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}',
    '.achievements-categories button{display:flex;align-items:center;gap:9px;min-height:54px;padding:11px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--text);text-align:left;font-size:12px;font-weight:700}',
    '.achievements-categories button>span{font-size:20px;color:var(--accent)}',
    '.achievements-categories button.active{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}',
    '.achievement-progress-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.achievement-progress-heading h3{font:23px Georgia,serif;margin:5px 0}',
    '.achievement-progress-symbol{font-size:30px}',
    '.achievement-progress-panel>p{font-size:12px;color:var(--muted);margin:8px 0 12px}',
    '.achievement-progress-panel>p strong{color:var(--text)}',
    '.achievement-progress-track{height:8px;border-radius:20px;background:var(--surface2);overflow:hidden}',
    '.achievement-progress-track span{height:100%;display:block;border-radius:20px;background:var(--accent)}',
    '.achievement-progress-foot{display:flex;justify-content:space-between;gap:10px;margin-top:9px;color:var(--muted);font-size:10px}',
    '.achievement-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.genre-achievement-selector{display:flex;flex-wrap:wrap;gap:8px}',
    '.genre-achievement-selector button{padding:9px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--text);font-size:11px;font-weight:700}',
    '.genre-achievement-selector button.active{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,var(--surface))}',
    '.achievement-card{display:flex;gap:12px;min-width:0;padding:15px;border:1px solid var(--line);border-radius:17px;background:var(--surface)}',
    '.achievement-card.is-locked{opacity:.62}',
    '.achievement-emblem{width:38px;height:38px;flex:0 0 38px;display:grid;place-items:center;border-radius:12px;background:var(--surface2);color:var(--accent);font-size:22px}',
    '.achievement-card.is-unlocked .achievement-emblem{background:color-mix(in srgb,var(--accent) 18%,var(--surface))}',
    '.achievement-card-content{min-width:0;flex:1}',
    '.achievement-card-top{display:flex;justify-content:space-between;gap:6px;color:var(--muted);font-size:9px}',
    '.achievement-card-top span:last-child{color:var(--accent);font-weight:800}',
    '.achievement-card h3{font:18px/1.2 Georgia,serif;margin:7px 0 5px}',
    '.achievement-card p{font-size:11px;line-height:1.45;color:var(--muted);margin:0}',
    '.achievement-card-bottom{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:12px}',
    '.achievement-card-bottom strong{font-size:10px;color:var(--text)}',
    '.achievement-card-bottom time{font-size:9px;color:var(--muted);white-space:nowrap}',
    '.achievements-category-panel{display:flex;align-items:flex-start;gap:15px}',
    '.achievements-category-icon{width:46px;height:46px;flex:0 0 46px;display:grid;place-items:center;border-radius:14px;background:color-mix(in srgb,var(--accent) 15%,var(--surface));color:var(--accent);font-size:25px}',
    '.achievements-category-panel h3{font:21px Georgia,serif;margin:5px 0}',
    '.achievements-category-status{display:inline-block;margin-top:13px;color:var(--accent);font-size:11px;font-weight:700}',
    '.achievements-stage-note{margin:0 2px;color:var(--muted);font-size:11px}',
    '#homeAchievementsPreview{margin:18px 0;padding:20px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}',
    '.home-achievements-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.home-achievements-heading h2{font:22px Georgia,serif;margin:5px 0}',
    '.home-achievements-heading p{font-size:12px;color:var(--muted);margin:0}',
    '.home-achievements-symbol{display:grid;place-items:center;width:38px;height:38px;color:var(--accent)}','.home-achievements-symbol svg{width:32px;height:32px;display:block}',
    '.home-achievements-list{display:grid;gap:8px;margin:15px 0}',
    '.home-achievement-item{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}',
    '.home-achievement-item>span{color:var(--accent);font-size:19px}',
    '.home-achievement-item div{min-width:0;flex:1;display:grid}',
    '.home-achievement-item strong{font:15px Georgia,serif}',
    '.home-achievement-item small,.home-achievement-item time{font-size:10px;color:var(--muted)}',
    '.home-achievements-empty{margin:15px 0;padding:13px;border:1px dashed var(--line);border-radius:13px;color:var(--muted);font-size:12px}',
    '.home-achievements-link{width:100%}',
    '@media(max-width:760px){.achievements-categories{grid-template-columns:1fr 1fr}.achievements-intro,.achievement-progress-panel,.achievements-category-panel{padding:17px}.achievement-list{grid-template-columns:1fr}.achievement-card{padding:13px}}'
  ].join('');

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
    syncAchievements();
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