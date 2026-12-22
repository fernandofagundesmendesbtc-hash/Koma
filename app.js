// Koma Scan — Dados e interatividade em JavaScript puro (sem framework)
// Para adicionar novas obras ou capítulos, basta editar o array SERIES abaixo.

const IMAGES = {
  eclipse: './src/assets/images/scan_cover_eclipse_1797977922211.jpg',
  estacao: './src/assets/images/scan_cover_estacao_1797977924443.jpg',
  coroa: './src/assets/images/scan_cover_coroa_1797977923470.jpg',
  chamas: './src/assets/images/scan_cover_chamas_1797977923930.jpg',
  page01: './src/assets/images/scan_page_01_1797977924755.jpg',
};

const SERIES = [
  {
    id: 'lamina-do-eclipse',
    title: 'Lâmina do Eclipse',
    author: 'Jin-Woo Park',
    group: 'Koma Scan',
    status: 'Em lançamento',
    year: 2026,
    genres: ['Ação', 'Fantasia'],
    cover: IMAGES.eclipse,
    featured: true,
    synopsis:
      'Quando o sol se apaga por sete dias e fendas abrem ruínas antigas no continente, um espadachim renegado é o único que ainda carrega uma lâmina forjada antes da queda.',
    chapters: [
      {
        num: 2,
        title: 'O Portão Esmeralda',
        date: '2026-12-22T12:00:00Z',
        pages: [IMAGES.page01, IMAGES.eclipse, IMAGES.page01],
      },
      {
        num: 1,
        title: 'Sob o Sol Apagado',
        date: '2026-12-20T18:00:00Z',
        pages: [IMAGES.eclipse, IMAGES.page01],
      },
    ],
  },
  {
    id: 'expresso-da-meia-noite',
    title: 'Expresso da Meia-Noite',
    author: 'Ha-Eun Choi',
    group: 'Norte Traduções',
    status: 'Em lançamento',
    year: 2026,
    genres: ['Sci-Fi', 'Seinen'],
    cover: IMAGES.estacao,
    synopsis:
      'Em uma metrópole suspensa coberta por garoa constante, um entregador noturno recebe pacotes destinados a estações removidas do mapa oficial.',
    chapters: [
      {
        num: 4,
        title: 'Bilhete sem Destino',
        date: '2026-12-21T20:00:00Z',
        pages: [IMAGES.estacao, IMAGES.page01],
      },
      {
        num: 3,
        title: 'Plataforma Zero',
        date: '2026-12-18T16:00:00Z',
        pages: [IMAGES.page01, IMAGES.estacao],
      },
    ],
  },
  {
    id: 'catedral-de-runas',
    title: 'Catedral de Runas',
    author: 'Min-Seo Han',
    group: 'Koma Scan',
    status: 'Em lançamento',
    year: 2026,
    genres: ['Fantasia', 'Ação'],
    cover: IMAGES.coroa,
    synopsis:
      'Um arquivista exilado retorna à catedral submersa para decifrar os sete selos que mantêm os magos antigos aprisionados atrás dos vitrais.',
    chapters: [
      {
        num: 1,
        title: 'Luz Verde nos Vitrais',
        date: '2026-12-19T14:00:00Z',
        pages: [IMAGES.coroa, IMAGES.page01],
      },
    ],
  },
  {
    id: 'santuario-de-outono',
    title: 'Santuário de Outono',
    author: 'Kenji Watanabe',
    group: 'Folha Scan',
    status: 'Concluído',
    year: 2025,
    genres: ['Seinen', 'Slice of Life'],
    cover: IMAGES.chamas,
    synopsis:
      'A cada outono, um viajante sobe os degraus de pedra de um santuário esquecido carregando apenas uma lanterna de papel e promessas antigas.',
    chapters: [
      {
        num: 1,
        title: 'Última Lanterna na Neblina',
        date: '2026-12-16T09:00:00Z',
        pages: [IMAGES.chamas, IMAGES.page01],
      },
    ],
  },
  {
    id: 'cronicas-de-ardosia',
    title: 'Crônicas de Ardósia',
    author: 'Seo-Jun Lim',
    group: 'Norte Traduções',
    status: 'Em lançamento',
    year: 2026,
    genres: ['Fantasia', 'Seinen'],
    cover: '',
    coverVariant: 'slate',
    synopsis:
      'Registros de campo de uma expedição enviada para mapear cidades flutuantes além da neblina do norte.',
    chapters: [
      {
        num: 1,
        title: 'A Primeira Bússola',
        date: '2026-12-14T11:00:00Z',
        pages: [IMAGES.page01, IMAGES.eclipse],
      },
    ],
  },
  {
    id: 'arquivo-floresta',
    title: 'Arquivo da Floresta Alta',
    author: 'Yuna Saito',
    group: 'Folha Scan',
    status: 'Em lançamento',
    year: 2026,
    genres: ['Slice of Life', 'Fantasia'],
    cover: '',
    coverVariant: 'forest',
    synopsis:
      'Uma jovem botânica cataloga árvores que guardam o eco de conversas antigas em suas cascas.',
    chapters: [
      {
        num: 1,
        title: 'Caderno de Raízes',
        date: '2026-12-11T15:00:00Z',
        pages: [IMAGES.page01, IMAGES.chamas],
      },
    ],
  },
];

const GENRES = ['Todos', 'Ação', 'Fantasia', 'Seinen', 'Sci-Fi', 'Slice of Life'];

const STORAGE_FAVS = 'koma_scan_favorites_v1';
const STORAGE_HISTORY = 'koma_scan_history_v1';

// Estado local
const state = {
  view: 'inicio',
  genre: 'Todos',
  query: '',
  sort: 'recentes',
  favorites: readStorage(STORAGE_FAVS, ['lamina-do-eclipse']),
  history: readStorage(STORAGE_HISTORY, {}),
  modalSeriesId: null,
  reader: null, // { seriesId, chapterNum }
  readerWidth: 760,
  readerTheme: 'dark',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignora caso localStorage esteja bloqueado
  }
}

function relativeDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recente';
  const hours = Math.floor((Date.now() - d.getTime()) / 36e5);
  if (hours < 1) return 'Agora';
  if (hours < 24) return `Há ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Ontem';
  if (days < 30) return `Há ${days}d`;
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderCoverInner(item) {
  if (item.cover) {
    return `<img src="${item.cover}" alt="Capa de ${escapeHtml(item.title)}" loading="lazy" referrerpolicy="no-referrer" />`;
  }
  const variant = item.coverVariant === 'forest' ? 'typo-cover--forest' : 'typo-cover--slate';
  return `
    <div class="typo-cover ${variant}">
      <div class="typo-cover__top">
        <span>${item.chapters.length} cap</span>
        <span>${item.year}</span>
      </div>
      <div>
        <div class="typo-cover__title">${escapeHtml(item.title)}</div>
        <div class="typo-cover__rule"></div>
      </div>
      <div class="typo-cover__bottom">
        <span>${escapeHtml(item.author)}</span>
        <span>PT-BR</span>
      </div>
    </div>
  `;
}

function getAllReleases() {
  const rows = [];
  for (const s of SERIES) {
    for (const ch of s.chapters) {
      rows.push({ series: s, chapter: ch });
    }
  }
  return rows.sort((a, b) => new Date(b.chapter.date) - new Date(a.chapter.date));
}

function toggleFavorite(seriesId) {
  const idx = state.favorites.indexOf(seriesId);
  if (idx >= 0) state.favorites.splice(idx, 1);
  else state.favorites.push(seriesId);
  writeStorage(STORAGE_FAVS, state.favorites);
  renderAll();
  if (state.modalSeriesId === seriesId) openModal(seriesId);
}

function setView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.view').forEach((el) => {
    el.classList.toggle('is-active', el.id === `view-${viewName}`);
  });
  document.querySelectorAll('[data-view]').forEach((btn) => {
    if (btn.classList.contains('nav__link') || btn.classList.contains('mobile-nav__link')) {
      btn.classList.toggle('is-active', btn.dataset.view === viewName);
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function createSeriesCard(item) {
  const isFav = state.favorites.includes(item.id);
  const hist = state.history[item.id];
  const progress = hist ? Math.min(100, Math.round(hist.pct || 100)) : 0;

  return `
    <article class="series-card">
      <button type="button" class="series-card__cover" data-open-modal="${item.id}" aria-label="Abrir ${escapeHtml(item.title)}">
        ${renderCoverInner(item)}
        ${progress > 0 ? `<div class="series-card__progress"><span style="width:${progress}%"></span></div>` : ''}
      </button>
      <div class="series-card__footer">
        <div class="series-card__info">
          <button type="button" class="series-card__title" data-open-modal="${item.id}">
            ${escapeHtml(item.title)}
          </button>
          <p class="series-card__meta">
            ${escapeHtml(item.author)} · ${item.chapters.length} cap
          </p>
        </div>
        <button
          type="button"
          class="fav-btn ${isFav ? 'is-saved' : ''}"
          data-toggle-fav="${item.id}"
          aria-label="${isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}"
          title="${isFav ? 'Salvo' : 'Salvar'}"
        >
          ${isFav ? '★' : '☆'}
        </button>
      </div>
    </article>
  `;
}

function renderHero() {
  const featured = SERIES.find((s) => s.featured) || SERIES[0];
  const lastCh = [...featured.chapters].sort((a, b) => a.num - b.num)[0];
  const hist = state.history[featured.id];

  document.getElementById('hero-meta').innerHTML = `
    <span class="meta-line__accent">Em destaque</span>
    <span aria-hidden="true">·</span>
    <span>${escapeHtml(featured.genres.join(' / '))}</span>
    <span aria-hidden="true">·</span>
    <span>${escapeHtml(featured.status)}</span>
  `;
  document.getElementById('hero-title').textContent = featured.title;
  document.getElementById('hero-synopsis').textContent = featured.synopsis;
  document.getElementById('hero-credits').innerHTML = `
    <span>Autor: <strong>${escapeHtml(featured.author)}</strong></span>
    <span aria-hidden="true">·</span>
    <span>Scan: <strong>${escapeHtml(featured.group)}</strong></span>
    <span aria-hidden="true">·</span>
    <span class="mono">Cap. ${lastCh.num}</span>
  `;
  document.getElementById('hero-cover-img').src = featured.cover;
  document.getElementById('hero-cover-img').alt = `Capa de ${featured.title}`;

  const readBtn = document.getElementById('hero-read-btn');
  readBtn.textContent = hist ? `Continuar Cap. ${hist.chapterNum}` : `Ler Capítulo ${lastCh.num}`;
  const targetChapter = hist ? hist.chapterNum : lastCh.num;

  readBtn.onclick = () => openReader(featured.id, targetChapter);
  document.getElementById('hero-cover-btn').onclick = () => openReader(featured.id, targetChapter);
  document.getElementById('hero-detail-btn').onclick = () => openModal(featured.id);
  document.getElementById('btn-quick-read').onclick = () => openReader(featured.id, targetChapter);

  const totalChapters = SERIES.reduce((acc, s) => acc + s.chapters.length, 0);
  document.getElementById('hero-stats').innerHTML = `
    <div><dt>Obras no acervo</dt><dd>${SERIES.length}</dd></div>
    <div><dt>Capítulos publicados</dt><dd>${totalChapters}</dd></div>
    <div><dt>Leituras salvas</dt><dd>${Object.keys(state.history).length}</dd></div>
    <div><dt>Favoritos</dt><dd>${state.favorites.length}</dd></div>
  `;
}

function renderUpdates() {
  const container = document.getElementById('home-updates');
  const sortedSeries = [...SERIES].sort((a, b) => {
    const aMax = Math.max(...a.chapters.map((c) => new Date(c.date).getTime()));
    const bMax = Math.max(...b.chapters.map((c) => new Date(c.date).getTime()));
    return bMax - aMax;
  });

  container.innerHTML = sortedSeries
    .slice(0, 4)
    .map((s) => {
      const latest = [...s.chapters].sort((a, b) => b.num - a.num).slice(0, 2);
      return `
        <article class="update-card">
          <button type="button" class="update-card__thumb" data-open-modal="${s.id}" aria-label="Detalhes de ${escapeHtml(s.title)}">
            ${renderCoverInner(s)}
          </button>
          <div class="update-card__body">
            <button type="button" class="update-card__title" data-open-modal="${s.id}">
              ${escapeHtml(s.title)}
            </button>
            <p class="update-card__meta">
              ${escapeHtml(s.genres.join(' / '))} · ${escapeHtml(s.group)}
            </p>
            <div class="update-card__chapters">
              ${latest
                .map(
                  (ch) => `
                  <button type="button" class="chapter-row-btn" data-read="${s.id}" data-ch="${ch.num}">
                    <span class="chapter-row-btn__num">Cap. ${ch.num}</span>
                    <span class="chapter-row-btn__date">${relativeDate(ch.date)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderReleasesTable() {
  const tbody = document.getElementById('releases-tbody');
  tbody.innerHTML = getAllReleases()
    .map(
      ({ series, chapter }) => `
      <tr>
        <td>
          <button type="button" class="btn-link" style="color:var(--text)" data-open-modal="${series.id}">
            ${escapeHtml(series.title)}
          </button>
        </td>
        <td>
          <span class="mono" style="color:var(--accent)">Cap. ${chapter.num}</span>
          <span style="color:var(--muted); margin-left:8px; font-size:0.8rem">${escapeHtml(chapter.title)}</span>
        </td>
        <td style="color:var(--muted)">${escapeHtml(series.group)} · PT-BR</td>
        <td class="mono" style="color:var(--muted)">${chapter.pages.length}</td>
        <td style="color:var(--muted)">${relativeDate(chapter.date)}</td>
        <td class="text-right">
          <button type="button" class="btn-link" data-read="${series.id}" data-ch="${chapter.num}">
            Ler →
          </button>
        </td>
      </tr>
    `
    )
    .join('');
}

function renderGenreFilters() {
  const el = document.getElementById('genre-filters');
  el.innerHTML = GENRES.map(
    (g) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.genre === g}"
        class="filter-btn ${state.genre === g ? 'is-active' : ''}"
        data-genre="${g}"
      >
        ${g}
      </button>
    `
  ).join('');
}

function renderCatalog() {
  document.getElementById('home-catalog').innerHTML = SERIES.map(createSeriesCard).join('');

  const q = state.query.trim().toLowerCase();
  let list = SERIES.filter((s) => {
    const matchGenre = state.genre === 'Todos' || s.genres.includes(state.genre);
    const matchQuery =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.author.toLowerCase().includes(q) ||
      s.genres.some((g) => g.toLowerCase().includes(q));
    return matchGenre && matchQuery;
  });

  if (state.sort === 'az') {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
  } else if (state.sort === 'capitulos') {
    list = [...list].sort((a, b) => b.chapters.length - a.chapters.length);
  } else {
    list = [...list].sort((a, b) => {
      const aMax = Math.max(...a.chapters.map((c) => new Date(c.date).getTime()));
      const bMax = Math.max(...b.chapters.map((c) => new Date(c.date).getTime()));
      return bMax - aMax;
    });
  }

  document.getElementById('full-catalog').innerHTML = list.map(createSeriesCard).join('');
  document.getElementById('catalog-empty').hidden = list.length > 0;
}

function renderFavorites() {
  const historyContainer = document.getElementById('history-list');
  const entries = Object.entries(state.history).sort(
    (a, b) => new Date(b[1].updatedAt) - new Date(a[1].updatedAt)
  );

  if (entries.length === 0) {
    historyContainer.innerHTML =
      '<p class="empty-state">Nenhum capítulo lido ainda. Comece uma obra para salvar seu progresso.</p>';
  } else {
    historyContainer.innerHTML = entries
      .map(([seriesId, info]) => {
        const s = SERIES.find((item) => item.id === seriesId);
        if (!s) return '';
        return `
          <div class="history-card">
            <div class="history-card__thumb">${renderCoverInner(s)}</div>
            <div class="history-card__body">
              <h4 class="history-card__title">${escapeHtml(s.title)}</h4>
              <p class="history-card__meta">Cap. ${info.chapterNum} · ${relativeDate(info.updatedAt)}</p>
              <button type="button" class="btn-link" data-read="${s.id}" data-ch="${info.chapterNum}">
                Retomar leitura →
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  const favSeries = SERIES.filter((s) => state.favorites.includes(s.id));
  document.getElementById('favorites-grid').innerHTML = favSeries.map(createSeriesCard).join('');
  document.getElementById('favorites-empty').hidden = favSeries.length > 0;
}

function openModal(seriesId) {
  const s = SERIES.find((item) => item.id === seriesId);
  if (!s) return;
  state.modalSeriesId = seriesId;

  const isFav = state.favorites.includes(s.id);
  const sorted = [...s.chapters].sort((a, b) => b.num - a.num);

  document.getElementById('modal-cover').innerHTML = renderCoverInner(s);
  document.getElementById('modal-meta').innerHTML = `
    <span class="meta-line__accent">${escapeHtml(s.genres.join(' / '))}</span>
    <span aria-hidden="true">·</span>
    <span>${escapeHtml(s.status)}</span>
    <span aria-hidden="true">·</span>
    <span class="mono">${s.year}</span>
  `;
  document.getElementById('modal-title').textContent = s.title;
  document.getElementById('modal-synopsis').textContent = s.synopsis;
  document.getElementById('modal-specs').innerHTML = `
    <div><dt>Autor</dt><dd>${escapeHtml(s.author)}</dd></div>
    <div><dt>Scan</dt><dd>${escapeHtml(s.group)}</dd></div>
    <div><dt>Formato</dt><dd>Vertical (Webtoon)</dd></div>
  `;

  const favBtn = document.getElementById('modal-fav-btn');
  favBtn.textContent = isFav ? '★ Salvo nos favoritos' : '☆ Salvar nos favoritos';
  favBtn.classList.toggle('is-saved', isFav);
  favBtn.onclick = () => toggleFavorite(s.id);

  const hist = state.history[s.id];
  const firstCh = [...s.chapters].sort((a, b) => a.num - b.num)[0];
  const readBtn = document.getElementById('modal-read-btn');
  readBtn.textContent = hist ? `Continuar Cap. ${hist.chapterNum}` : `Ler Cap. ${firstCh.num}`;
  readBtn.onclick = () => {
    closeModal();
    openReader(s.id, hist ? hist.chapterNum : firstCh.num);
  };

  document.getElementById('modal-chapters-title').textContent = `Capítulos (${sorted.length})`;
  document.getElementById('modal-chapters').innerHTML = sorted
    .map(
      (ch) => `
      <li>
        <button type="button" data-read="${s.id}" data-ch="${ch.num}">
          <span class="chapter-list__left">
            <span class="chapter-list__num">Cap. ${ch.num}</span>
            <span class="chapter-list__name">${escapeHtml(ch.title)}</span>
          </span>
          <span class="chapter-list__meta">${ch.pages.length} págs · ${relativeDate(ch.date)}</span>
        </button>
      </li>
    `
    )
    .join('');

  document.getElementById('detail-modal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  state.modalSeriesId = null;
  document.getElementById('detail-modal').hidden = true;
  if (!state.reader) document.body.style.overflow = '';
}

function openReader(seriesId, chapterNum) {
  const s = SERIES.find((item) => item.id === seriesId);
  if (!s) return;
  const sorted = [...s.chapters].sort((a, b) => a.num - b.num);
  const ch = sorted.find((c) => c.num === Number(chapterNum)) || sorted[0];
  if (!ch) return;

  state.reader = { seriesId: s.id, chapterNum: ch.num };
  state.history[s.id] = {
    chapterNum: ch.num,
    pct: 25,
    updatedAt: new Date().toISOString(),
  };
  writeStorage(STORAGE_HISTORY, state.history);

  document.getElementById('reader-series-title').textContent = s.title;
  document.getElementById('reader-chapter-title').textContent = `Cap. ${ch.num} · ${ch.title}`;

  const select = document.getElementById('reader-chapter-select');
  select.innerHTML = sorted
    .map(
      (item) =>
        `<option value="${item.num}" ${item.num === ch.num ? 'selected' : ''}>Cap. ${item.num}</option>`
    )
    .join('');

  const strip = document.getElementById('reader-strip');
  strip.style.maxWidth = `${state.readerWidth}px`;
  strip.innerHTML = ch.pages
    .map(
      (src, idx) =>
        `<img src="${src}" alt="Página ${idx + 1} de ${escapeHtml(ch.title)}" referrerpolicy="no-referrer" />`
    )
    .join('');

  const idx = sorted.findIndex((item) => item.num === ch.num);
  const prevBtn = document.getElementById('reader-prev-ch');
  const nextBtn = document.getElementById('reader-next-ch');

  prevBtn.disabled = idx <= 0;
  prevBtn.style.opacity = idx <= 0 ? '0.35' : '1';
  prevBtn.onclick = () => {
    if (idx > 0) openReader(s.id, sorted[idx - 1].num);
  };

  if (idx < sorted.length - 1) {
    nextBtn.textContent = `Próximo capítulo (Cap. ${sorted[idx + 1].num}) →`;
    nextBtn.onclick = () => openReader(s.id, sorted[idx + 1].num);
  } else {
    nextBtn.textContent = 'Voltar ao catálogo';
    nextBtn.onclick = () => closeReader();
  }

  const readerEl = document.getElementById('reader');
  readerEl.hidden = false;
  applyReaderTheme();
  const scrollBox = document.getElementById('reader-scroll');
  scrollBox.scrollTop = 0;
  document.getElementById('reader-progress-bar').style.width = '10%';
  document.body.style.overflow = 'hidden';

  renderHero();
  renderFavorites();
  renderCatalog();
}

function closeReader() {
  state.reader = null;
  document.getElementById('reader').hidden = true;
  document.body.style.overflow = '';
}

function applyReaderTheme() {
  const readerEl = document.getElementById('reader');
  readerEl.classList.remove('reader--oled', 'reader--paper');
  if (state.readerTheme === 'oled') readerEl.classList.add('reader--oled');
  if (state.readerTheme === 'paper') readerEl.classList.add('reader--paper');
}

function renderAll() {
  renderHero();
  renderUpdates();
  renderReleasesTable();
  renderGenreFilters();
  renderCatalog();
  renderFavorites();
}

// ---------- Eventos Globais ----------

document.addEventListener('click', (e) => {
  const viewBtn = e.target.closest('[data-view]');
  if (viewBtn) {
    e.preventDefault();
    setView(viewBtn.dataset.view);
    return;
  }

  const brandLink = e.target.closest('[data-view-link]');
  if (brandLink) {
    e.preventDefault();
    setView(brandLink.dataset.viewLink);
    return;
  }

  const favBtn = e.target.closest('[data-toggle-fav]');
  if (favBtn) {
    e.stopPropagation();
    toggleFavorite(favBtn.dataset.toggleFav);
    return;
  }

  const readBtn = e.target.closest('[data-read]');
  if (readBtn) {
    closeModal();
    openReader(readBtn.dataset.read, readBtn.dataset.ch);
    return;
  }

  const modalBtn = e.target.closest('[data-open-modal]');
  if (modalBtn) {
    openModal(modalBtn.dataset.openModal);
    return;
  }

  const genreBtn = e.target.closest('[data-genre]');
  if (genreBtn) {
    state.genre = genreBtn.dataset.genre;
    renderGenreFilters();
    renderCatalog();
  }
});

document.getElementById('catalog-search').addEventListener('input', (e) => {
  state.query = e.target.value;
  renderCatalog();
});

document.getElementById('catalog-sort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderCatalog();
});

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('detail-modal').addEventListener('click', (e) => {
  if (e.target.id === 'detail-modal') closeModal();
});

document.getElementById('reader-close').addEventListener('click', closeReader);
document.getElementById('reader-chapter-select').addEventListener('change', (e) => {
  if (state.reader) openReader(state.reader.seriesId, e.target.value);
});

document.getElementById('reader-theme-select').addEventListener('change', (e) => {
  state.readerTheme = e.target.value;
  applyReaderTheme();
});

document.getElementById('reader-zoom-out').addEventListener('click', () => {
  state.readerWidth = Math.max(480, state.readerWidth - 80);
  document.getElementById('reader-strip').style.maxWidth = `${state.readerWidth}px`;
  document.getElementById('reader-zoom-label').textContent = `${state.readerWidth}px`;
});

document.getElementById('reader-zoom-in').addEventListener('click', () => {
  state.readerWidth = Math.min(1160, state.readerWidth + 80);
  document.getElementById('reader-strip').style.maxWidth = `${state.readerWidth}px`;
  document.getElementById('reader-zoom-label').textContent = `${state.readerWidth}px`;
});

document.getElementById('reader-scroll').addEventListener('scroll', (e) => {
  const el = e.currentTarget;
  const max = Math.max(1, el.scrollHeight - el.clientHeight);
  const pct = Math.min(100, Math.round((el.scrollTop / max) * 100));
  document.getElementById('reader-progress-bar').style.width = `${Math.max(4, pct)}%`;

  if (state.reader) {
    state.history[state.reader.seriesId] = {
      chapterNum: state.reader.chapterNum,
      pct: Math.max(25, pct),
      updatedAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_HISTORY, state.history);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.reader) closeReader();
    else if (state.modalSeriesId) closeModal();
  }
});

// Inicializa o site
renderAll();
