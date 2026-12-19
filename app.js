const API_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';
const API_KEY_STORAGE = 'cineora-tmdb-key';
const PROFILE_STORAGE = 'cineora-profile';
const PROFILE_LIST_STORAGE = 'cineora-profiles';
const WATCHLIST_STORAGE = 'cineora-watchlists';

const defaultProfiles = [
  { id: 'ana', name: 'Perfil 1', avatar: 'assets/profiles/classico-1.svg' },
  { id: 'beto', name: 'Perfil 2', avatar: 'assets/profiles/classico-2.svg' },
  { id: 'visitante', name: 'Perfil 3', avatar: 'assets/profiles/classico-3.svg' }
];

const availableAvatars = [
  'assets/profiles/classico-1.svg',
  'assets/profiles/classico-2.svg',
  'assets/profiles/classico-3.svg',
  'assets/profiles/classico-4.svg',
  'assets/profiles/classico-5.svg',
  'assets/profiles/classico-6.svg'
];

const freeYoutubeMovies = [
  {
    id: 'free-big-buck-bunny',
    mediaType: 'movie',
    title: 'Big Buck Bunny',
    year: '2008',
    rating: '—',
    overview: 'Animação open content da Blender Foundation, liberada para assistir gratuitamente.',
    poster: 'https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/aqz-KE-bpKQ/maxresdefault.jpg',
    genres: ['Animação', 'Open content'],
    youtubeId: 'aqz-KE-bpKQ',
    videoFiles: [
      { label: '1080p', url: 'https://video.blender.org/object-storage/web_videos/6402b77c-b61f-4a06-96ca-c8420a2becf4-1080.mp4' },
      { label: '720p', url: 'https://video.blender.org/object-storage/web_videos/6402b77c-b61f-4a06-96ca-c8420a2becf4-720.mp4' },
      { label: '480p', url: 'https://video.blender.org/object-storage/web_videos/6402b77c-b61f-4a06-96ca-c8420a2becf4-480.mp4' },
      { label: '360p', url: 'https://video.blender.org/object-storage/web_videos/6402b77c-b61f-4a06-96ca-c8420a2becf4-360.mp4' },
      { label: '240p', url: 'https://video.blender.org/object-storage/web_videos/6402b77c-b61f-4a06-96ca-c8420a2becf4-240.mp4' }
    ],
    subtitles: []
  },
  {
    id: 'free-big-buck-bunny-original',
    mediaType: 'movie',
    title: 'Big Buck Bunny (original)',
    year: '2008',
    rating: '—',
    overview: 'Versão original do curta open content da Blender Foundation.',
    poster: 'https://i.ytimg.com/vi/YE7VzlLtp-4/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/YE7VzlLtp-4/maxresdefault.jpg',
    genres: ['Animação', 'Open content'],
    youtubeId: 'YE7VzlLtp-4',
    videoFiles: [
      { label: '720p', url: 'https://video.blender.org/object-storage/web_videos/bf1f3fb5-b119-4f9f-9930-8e20e892b898-720.mp4' },
      { label: '480p', url: 'https://video.blender.org/object-storage/web_videos/bf1f3fb5-b119-4f9f-9930-8e20e892b898-480.mp4' },
      { label: '360p', url: 'https://video.blender.org/object-storage/web_videos/bf1f3fb5-b119-4f9f-9930-8e20e892b898-360.mp4' },
      { label: '240p', url: 'https://video.blender.org/object-storage/web_videos/bf1f3fb5-b119-4f9f-9930-8e20e892b898-240.mp4' }
    ],
    subtitles: []
  },
  {
    id: 'free-sintel',
    mediaType: 'movie',
    title: 'Sintel',
    year: '2010',
    rating: '—',
    overview: 'Filme open content da Blender Foundation, disponível integralmente no YouTube.',
    poster: 'https://i.ytimg.com/vi/eRsGyueVLvQ/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/eRsGyueVLvQ/maxresdefault.jpg',
    genres: ['Animação', 'Fantasia'],
    youtubeId: 'eRsGyueVLvQ',
    videoFiles: [
      { label: '1080p', url: 'https://video.blender.org/object-storage/web_videos/0eb052d0-fd51-43e6-aa33-ecdbf77a5d40-818.mp4' },
      { label: '720p', url: 'https://video.blender.org/object-storage/web_videos/0eb052d0-fd51-43e6-aa33-ecdbf77a5d40-720.mp4' },
      { label: '480p', url: 'https://video.blender.org/object-storage/web_videos/0eb052d0-fd51-43e6-aa33-ecdbf77a5d40-480.mp4' },
      { label: '360p', url: 'https://video.blender.org/object-storage/web_videos/0eb052d0-fd51-43e6-aa33-ecdbf77a5d40-360.mp4' },
      { label: '240p', url: 'https://video.blender.org/object-storage/web_videos/0eb052d0-fd51-43e6-aa33-ecdbf77a5d40-240.mp4' }
    ],
    subtitles: [
      { label: 'Português', src: 'https://durian.blender.org/wp-content/content/subtitles/sintel_pt.srt', srclang: 'pt', default: true },
      { label: 'English', src: 'https://durian.blender.org/wp-content/content/subtitles/sintel_en.srt', srclang: 'en' },
      { label: 'Español', src: 'https://durian.blender.org/wp-content/content/subtitles/sintel_es.srt', srclang: 'es' }
    ]
  },
  {
    id: 'free-tears-of-steel',
    mediaType: 'movie',
    title: 'Tears of Steel',
    year: '2012',
    rating: '—',
    overview: 'Filme open content da Blender Foundation em 4K, liberado para assistir gratuitamente.',
    poster: 'https://i.ytimg.com/vi/OHOpb2fS-cM/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/OHOpb2fS-cM/maxresdefault.jpg',
    genres: ['Ficção científica', 'Open content'],
    youtubeId: 'OHOpb2fS-cM',
    videoFiles: [
      { label: '1080p', url: 'https://video.blender.org/object-storage/web_videos/8533ea43-4271-4a57-9694-e9d0b35e1aa1-800.mp4' },
      { label: '720p', url: 'https://video.blender.org/object-storage/web_videos/8533ea43-4271-4a57-9694-e9d0b35e1aa1-720.mp4' },
      { label: '480p', url: 'https://video.blender.org/object-storage/web_videos/8533ea43-4271-4a57-9694-e9d0b35e1aa1-480.mp4' },
      { label: '360p', url: 'https://video.blender.org/object-storage/web_videos/8533ea43-4271-4a57-9694-e9d0b35e1aa1-360.mp4' },
      { label: '240p', url: 'https://video.blender.org/object-storage/web_videos/8533ea43-4271-4a57-9694-e9d0b35e1aa1-240.mp4' }
    ],
    subtitles: [
      { label: 'Português (BR)', src: 'https://download.blender.org/demo/movies/ToS/subtitles/TOS-PT-BR.srt', srclang: 'pt-BR', default: true },
      { label: 'English', src: 'https://download.blender.org/demo/movies/ToS/subtitles/TOS-en.srt', srclang: 'en' },
      { label: 'Español', src: 'https://download.blender.org/demo/movies/ToS/subtitles/TOS-es.srt', srclang: 'es' }
    ]
  }
];

const state = {
  apiKey: localStorage.getItem(API_KEY_STORAGE) || '',
  activeProfile: localStorage.getItem(PROFILE_STORAGE) || 'ana',
  profiles: readJSON(PROFILE_LIST_STORAGE, defaultProfiles),
  filter: 'inicio',
  query: '',
  items: [],
  releases: [],
  homeRows: [],
  selectedGenre: null,
  genres: { movie: [], tv: [] },
  watchlists: readJSON(WATCHLIST_STORAGE, {})
};

const elements = {
  hero: document.querySelector('#hero'),
  heroTitle: document.querySelector('#hero-title'),
  heroMeta: document.querySelector('#hero-meta'),
  heroDescription: document.querySelector('#hero-description'),
  heroPlay: document.querySelector('#hero-play'),
  heroList: document.querySelector('#hero-list'),
  rows: document.querySelector('#rows'),
  freeRow: document.querySelector('#free-row'),
  emptyState: document.querySelector('#empty-state'),
  search: document.querySelector('#search-input'),
  profileAvatar: document.querySelector('#profile-avatar'),
  profileName: document.querySelector('#profile-name'),
  detailsDialog: document.querySelector('#details-dialog'),
  detailsContent: document.querySelector('#details-content'),
  profilesDialog: document.querySelector('#profiles-dialog'),
  profilesList: document.querySelector('#profiles-list'),
  profileForm: document.querySelector('#profile-form'),
  newProfileName: document.querySelector('#new-profile-name'),
  avatarChoices: document.querySelector('#avatar-choices'),
  editProfileForm: document.querySelector('#edit-profile-form'),
  editProfileId: document.querySelector('#edit-profile-id'),
  editProfileName: document.querySelector('#edit-profile-name'),
  editAvatarChoices: document.querySelector('#edit-avatar-choices'),
  settingsDialog: document.querySelector('#settings-dialog'),
  settingsForm: document.querySelector('#settings-form'),
  tmdbKey: document.querySelector('#tmdb-key'),
  playerDialog: document.querySelector('#player-dialog'),
  playerEyebrow: document.querySelector('#player-eyebrow'),
  playerTitle: document.querySelector('#player-title'),
  playerContent: document.querySelector('#player-content'),
  toast: document.querySelector('#toast')
};

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value = '') {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function itemKey(item) {
  return `${item.mediaType}-${item.id}`;
}

function findItem(key) {
  const inCatalog = state.items.find(item => itemKey(item) === key);
  if (inCatalog) return inCatalog;
  const freeMovie = freeYoutubeMovies.find(item => itemKey(item) === key);
  if (freeMovie) return freeMovie;
  for (const list of Object.values(state.watchlists)) {
    const saved = list && list[key];
    if (saved) return saved;
  }
  return null;
}

async function api(path, params = {}) {
  if (!state.apiKey) throw new Error('Configure sua chave da API do TMDB.');
  const url = new URL(`${API_BASE}${path}`);
  url.searchParams.set('api_key', state.apiKey);
  url.searchParams.set('language', 'pt-BR');
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 401) throw new Error('A chave do TMDB é inválida. Verifique a configuração.');
    throw new Error(`O TMDB respondeu com erro ${response.status}.`);
  }
  return response.json();
}

function mapItem(raw, forcedType) {
  const mediaType = forcedType || raw.media_type;
  if (!['movie', 'tv'].includes(mediaType)) return null;
  const date = raw.release_date || raw.first_air_date || '';
  const genreIds = raw.genre_ids || [];
  const genres = genreIds
    .map(id => state.genres[mediaType]?.find(genre => genre.id === id)?.name)
    .filter(Boolean);
  return {
    id: raw.id,
    mediaType,
    title: raw.title || raw.name || 'Sem título',
    year: date ? date.slice(0, 4) : '—',
    releaseDate: date,
    rating: Number(raw.vote_average || 0).toFixed(1),
    overview: raw.overview || 'Sinopse não disponível em português.',
    poster: raw.poster_path ? `${IMAGE_BASE}/w500${raw.poster_path}` : '',
    backdrop: raw.backdrop_path ? `${IMAGE_BASE}/w1280${raw.backdrop_path}` : '',
    genres,
    trailer: ''
  };
}

function pickTrailer(videos) {
  const results = videos?.results || [];
  const trailer = results.find(video => video.site === 'YouTube' && video.type === 'Trailer' && video.official)
    || results.find(video => video.site === 'YouTube' && video.type === 'Trailer')
    || results.find(video => video.site === 'YouTube' && video.type === 'Teaser');
  return trailer?.key || '';
}

function mapDetails(raw, mediaType) {
  const item = mapItem(raw, mediaType);
  item.genres = (raw.genres || []).map(genre => genre.name);
  const runtime = raw.runtime || raw.episode_run_time?.[0];
  item.runtime = runtime ? `${runtime} min` : '';
  item.trailer = pickTrailer(raw.videos);
  return item;
}

function legalUrl(item) {
  if (item.youtubeId) return `https://www.youtube.com/watch?v=${item.youtubeId}`;
  return `https://www.justwatch.com/br/busca?q=${encodeURIComponent(item.title)}`;
}

function metaMarkup(item) {
  return `<span class="rating">★ ${escapeHtml(item.rating)}</span><span>${escapeHtml(item.year)}</span><span>${item.mediaType === 'movie' ? 'Filme' : 'Série'}</span>${item.runtime ? `<span>${escapeHtml(item.runtime)}</span>` : ''}`;
}

function posterMarkup(item) {
  const key = escapeHtml(itemKey(item));
  const title = escapeHtml(item.title);
  const image = item.poster
    ? `<img src="${escapeHtml(item.poster)}" alt="Pôster de ${title}" loading="lazy" />`
    : `<span class="poster-title">${title}</span>`;
  return `<button class="poster" data-action="details" data-key="${key}" aria-label="Ver detalhes de ${title}">${image}<span class="poster-badge">${item.mediaType === 'movie' ? 'Filme' : 'Série'}</span></button>`;
}

function cardMarkup(item) {
  const key = escapeHtml(itemKey(item));
  const saved = Boolean(state.watchlists[state.activeProfile]?.[itemKey(item)]);
  return `<article class="card">${posterMarkup(item)}<div class="card-info"><h3 class="card-title">${escapeHtml(item.title)}</h3><p class="card-meta">${escapeHtml(item.year)} • ★ ${escapeHtml(item.rating)}</p><div class="card-actions"><button class="icon-button" data-action="play" data-key="${key}" aria-label="Assistir ${escapeHtml(item.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7V5Z" /></svg></button><button class="icon-button ${saved ? 'active' : ''}" data-action="toggle-list" data-key="${key}" aria-label="${saved ? 'Remover da' : 'Adicionar à'} lista"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${saved ? 'M5 12h14' : 'M12 5v14M5 12h14'}" /></svg></button></div></div></article>`;
}

function rowMarkup(title, items, subtitle = '') {
  if (!items.length) return '';
  return `<section class="row"><div class="row-header"><h2>${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ''}</div><div class="row-track">${items.map(cardMarkup).join('')}</div></section>`;
}

function renderFreeRow() {
  elements.freeRow.innerHTML = rowMarkup('Grátis no YouTube', freeYoutubeMovies, 'Blender Foundation');
}

function renderHero(item) {
  elements.hero.hidden = false;
  const background = item.backdrop
    ? `linear-gradient(90deg, rgba(11, 13, 18, 0.96), rgba(11, 13, 18, 0.2)), url("${item.backdrop}")`
    : 'linear-gradient(135deg, #312e81, #0f766e)';
  elements.hero.style.setProperty('--hero-bg', background);
  elements.heroTitle.textContent = item.title;
  elements.heroMeta.innerHTML = metaMarkup(item);
  elements.heroDescription.textContent = item.overview;
  elements.heroPlay.dataset.key = itemKey(item);
  elements.heroList.dataset.key = itemKey(item);
  const saved = Boolean(state.watchlists[state.activeProfile]?.[itemKey(item)]);
  elements.heroList.querySelector('span').textContent = saved ? 'Na minha lista' : 'Minha lista';
}

function renderMessage(title, text, action = 'home', label = 'Explorar catálogo') {
  elements.hero.hidden = true;
  elements.emptyState.hidden = true;
  elements.rows.innerHTML = `<div class="empty-state"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p><button class="button button-primary" data-action="${action}">${escapeHtml(label)}</button></div>`;
}

function renderSetup() {
  renderMessage('Conecte o TMDB', 'Salve sua chave da API para carregar filmes, séries e trailers.', 'settings', 'Configurar TMDB');
}

function renderError(message) {
  renderMessage('Não foi possível carregar o catálogo', message, 'retry', 'Tentar novamente');
}

function renderCatalog() {
  if (!state.items.length) {
    renderMessage('Nenhum título encontrado', 'Tente outra categoria ou busca.');
    return;
  }
  const heroItem = state.items.find(item => item.backdrop && item.mediaType === 'movie')
    || state.items.find(item => item.backdrop)
    || state.items[0];
  renderHero(heroItem);
  elements.emptyState.hidden = true;
  if (state.filter === 'inicio') {
    const newArrivals = [...new Map([...freeYoutubeMovies, ...state.items.slice(0, 6)].map(item => [itemKey(item), item])).values()];
    const baseRows = [
      rowMarkup('Em alta', state.items),
      rowMarkup('Lançamentos', state.releases.slice(0, 12)),
      rowMarkup('Acabou de chegar no site', newArrivals)
    ];
    const genreRows = state.homeRows.map(row => rowMarkup(row.title, row.items));
    const catalogRows = [
      rowMarkup('Filmes', state.items.filter(item => item.mediaType === 'movie')),
      rowMarkup('Séries', state.items.filter(item => item.mediaType === 'tv'))
    ];
    elements.rows.innerHTML = [...baseRows, ...genreRows, ...catalogRows].join('');
  } else if (state.filter === 'genero' && state.selectedGenre) {
    elements.rows.innerHTML = rowMarkup(state.selectedGenre.name, state.items, `${state.items.length} títulos`);
  } else {
    const title = state.filter === 'filmes' ? 'Filmes em alta' : 'Séries em alta';
    elements.rows.innerHTML = rowMarkup(title, state.items);
  }
}

function renderGenres() {
  elements.hero.hidden = true;
  elements.emptyState.hidden = true;
  const section = (title, genres, mediaType) => `<section class="row genre-section"><div class="row-header"><h2>${escapeHtml(title)}</h2></div><div class="genre-grid">${genres.map(genre => `<button class="genre-card" data-action="select-genre" data-genre-id="${genre.id}" data-genre-name="${escapeHtml(genre.name)}" data-media-type="${mediaType}">${escapeHtml(genre.name)}</button>`).join('')}</div></section>`;
  elements.rows.innerHTML = section('Gêneros de filmes', state.genres.movie, 'movie') + section('Gêneros de séries', state.genres.tv, 'tv');
}

function renderResults(title, items) {
  elements.hero.hidden = true;
  if (!items.length) {
    renderMessage('Nenhum resultado', 'Tente buscar outro filme ou série.');
    return;
  }
  elements.emptyState.hidden = true;
  elements.rows.innerHTML = rowMarkup(title, items, `${items.length} títulos`);
}

function renderList() {
  const items = Object.values(state.watchlists[state.activeProfile] || {});
  state.items = items;
  if (!items.length) {
    renderMessage('Sua lista está vazia', 'Adicione filmes e séries para assistirem depois.', 'home', 'Explorar catálogo');
    return;
  }
  elements.hero.hidden = true;
  elements.emptyState.hidden = true;
  elements.rows.innerHTML = rowMarkup('Minha lista', items, `${items.length} títulos`);
}

async function loadCatalog() {
  if (!state.apiKey) {
    renderSetup();
    return;
  }
  elements.hero.hidden = true;
  elements.emptyState.hidden = true;
  elements.rows.innerHTML = '<div class="empty-state"><p>Carregando catálogo do TMDB...</p></div>';
  try {
    if (state.query) {
      const data = await api('/search/multi', { query: state.query, include_adult: 'false' });
      state.items = data.results.map(raw => mapItem(raw)).filter(Boolean);
      renderResults(`Resultados para “${state.query}”`, state.items);
      return;
    }
    if (state.filter === 'lista') {
      renderList();
      return;
    }
    if (state.filter === 'generos') {
      if (!state.genres.movie.length || !state.genres.tv.length) {
        const [movieGenres, tvGenres] = await Promise.all([
          api('/genre/movie/list'),
          api('/genre/tv/list')
        ]);
        state.genres = { movie: movieGenres.genres, tv: tvGenres.genres };
      }
      renderGenres();
      return;
    }
    if (state.filter === 'genero' && state.selectedGenre) {
      const data = await api(`/discover/${state.selectedGenre.mediaType}`, {
        with_genres: state.selectedGenre.id,
        sort_by: 'popularity.desc',
        include_adult: 'false'
      });
      state.items = data.results.map(raw => mapItem(raw, state.selectedGenre.mediaType)).filter(Boolean);
      renderCatalog();
      return;
    }
    const [movies, series, releasesMovies, releasesTv, movieGenres, tvGenres] = await Promise.all([
      api('/trending/movie/week'),
      api('/trending/tv/week'),
      api('/discover/movie', { sort_by: 'primary_release_date.desc', include_adult: 'false' }),
      api('/discover/tv', { sort_by: 'first_air_date.desc', include_adult: 'false' }),
      api('/genre/movie/list'),
      api('/genre/tv/list')
    ]);
    state.genres = { movie: movieGenres.genres, tv: tvGenres.genres };
    const movieItems = movies.results.map(raw => mapItem(raw, 'movie')).filter(Boolean);
    const tvItems = series.results.map(raw => mapItem(raw, 'tv')).filter(Boolean);
    state.items = state.filter === 'filmes' ? movieItems : state.filter === 'series' ? tvItems : [...movieItems, ...tvItems];
    state.releases = [
      ...releasesMovies.results.map(raw => mapItem(raw, 'movie')),
      ...releasesTv.results.map(raw => mapItem(raw, 'tv'))
    ].filter(Boolean).sort((a, b) => (b.releaseDate || '').localeCompare(a.releaseDate || ''));
    if (state.filter === 'inicio') {
      const genreRows = [
        { title: 'Animação', genreId: 16 },
        { title: 'Ação e aventura', genreId: 28 },
        { title: 'Comédia', genreId: 35 },
        { title: 'Ficção científica', genreId: 878 },
        { title: 'Terror', genreId: 27 },
        { title: 'Documentário', genreId: 99 },
        { title: 'Romance', genreId: 10749 },
        { title: 'Mistério', genreId: 9648 },
        { title: 'Família', genreId: 10751 },
        { title: 'Crime', genreId: 80 }
      ];
      state.homeRows = await Promise.all(genreRows.map(async row => {
        const data = await api('/discover/movie', {
          with_genres: row.genreId,
          sort_by: 'popularity.desc',
          include_adult: 'false'
        });
        return {
          title: row.title,
          items: data.results.map(raw => mapItem(raw, 'movie')).filter(Boolean)
        };
      }));
    }
    renderCatalog();
  } catch (error) {
    renderError(error.message);
  }
}

function detailsMarkup(item) {
  const key = escapeHtml(itemKey(item));
  const image = item.backdrop || item.poster;
  const style = image ? ` style="background-image: linear-gradient(0deg, var(--surface), transparent 75%), url('${escapeHtml(image)}')"` : '';
  const saved = Boolean(state.watchlists[state.activeProfile]?.[itemKey(item)]);
  const playLabel = item.youtubeId ? 'Assistir completo' : 'Assistir trailer';
  const legalLabel = item.youtubeId ? 'Abrir no YouTube' : 'Onde assistir legalmente';
  return `<div class="details-hero"${style}><h2>${escapeHtml(item.title)}</h2></div><div class="details-body"><div class="meta">${metaMarkup(item)}</div><p>${escapeHtml(item.overview)}</p><div class="tag-list">${item.genres.map(genre => `<span class="tag">${escapeHtml(genre)}</span>`).join('')}</div><div class="details-actions"><button class="button button-primary" data-action="play" data-key="${key}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7V5Z" /></svg>${playLabel}</button><a class="button button-secondary" href="${escapeHtml(legalUrl(item))}" target="_blank" rel="noopener noreferrer">${legalLabel}</a><button class="button button-secondary" data-action="toggle-list" data-key="${key}">${saved ? 'Remover da lista' : 'Adicionar à lista'}</button></div></div>`;
}

async function openDetails(item) {
  elements.detailsContent.innerHTML = detailsMarkup(item);
  elements.detailsDialog.showModal();
  if (item.youtubeId || !state.apiKey) return;
  try {
    const raw = await api(`/${item.mediaType}/${item.id}`, { append_to_response: 'videos,credits' });
    const detailed = mapDetails(raw, item.mediaType);
    const index = state.items.findIndex(entry => itemKey(entry) === itemKey(item));
    if (index >= 0) state.items[index] = detailed;
    elements.detailsContent.innerHTML = detailsMarkup(detailed);
  } catch (error) {
    showToast(error.message);
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remaining}`;
}

function customPlayerMarkup(item) {
  const firstFile = item.videoFiles[0];
  const tracks = item.subtitles.map(subtitle => `<track kind="subtitles" src="${escapeHtml(subtitle.src)}" srclang="${escapeHtml(subtitle.srclang)}" label="${escapeHtml(subtitle.label)}" ${subtitle.default ? 'default' : ''} />`).join('');
  const qualityOptions = item.videoFiles.map((file, index) => `<option value="${escapeHtml(file.url)}" ${index === 0 ? 'selected' : ''}>${escapeHtml(file.label)}</option>`).join('');
  const subtitleOptions = [`<option value="">Sem legendas</option>`, ...item.subtitles.map((subtitle, index) => `<option value="${index}" ${subtitle.default ? 'selected' : ''}>${escapeHtml(subtitle.label)}</option>`)].join('');
  return `<div class="custom-player"><video playsinline preload="metadata" src="${escapeHtml(firstFile.url)}">${tracks}</video><div class="custom-controls"><button type="button" data-custom="play" aria-label="Reproduzir ou pausar">▶</button><button type="button" data-custom="rewind" aria-label="Voltar 10 segundos">-10s</button><button type="button" data-custom="forward" aria-label="Adiantar 10 segundos">+10s</button><span class="custom-time" data-custom="current">0:00</span><input class="custom-progress" data-custom="progress" type="range" min="0" max="100" value="0" step="0.1" aria-label="Progresso" /><span class="custom-time" data-custom="duration">0:00</span><select data-custom="quality" aria-label="Qualidade">${qualityOptions}</select><select data-custom="subtitles" aria-label="Legendas">${subtitleOptions}</select><select data-custom="speed" aria-label="Velocidade"><option value="0.5">0.5x</option><option value="1" selected>1x</option><option value="1.5">1.5x</option><option value="2">2x</option></select><button type="button" data-custom="mute" aria-label="Ativar ou desativar som">Som</button><input class="custom-volume" data-custom="volume" type="range" min="0" max="1" step="0.05" value="1" aria-label="Volume" /><button type="button" data-custom="fullscreen" aria-label="Tela cheia">⛶</button></div></div>`;
}

function openCustomPlayer(item) {
  elements.playerContent.className = 'custom-player-wrap';
  elements.playerTitle.textContent = item.title;
  elements.playerEyebrow.textContent = 'Filme completo gratuito';
  elements.playerContent.innerHTML = customPlayerMarkup(item);
  elements.playerDialog.showModal();

  const container = elements.playerContent.querySelector('.custom-player');
  const video = container.querySelector('video');
  const progress = container.querySelector('[data-custom="progress"]');
  const current = container.querySelector('[data-custom="current"]');
  const duration = container.querySelector('[data-custom="duration"]');
  const playButton = container.querySelector('[data-custom="play"]');
  const quality = container.querySelector('[data-custom="quality"]');
  const subtitles = container.querySelector('[data-custom="subtitles"]');
  const speed = container.querySelector('[data-custom="speed"]');
  const muteButton = container.querySelector('[data-custom="mute"]');
  const volume = container.querySelector('[data-custom="volume"]');

  const updatePlayButton = () => {
    playButton.textContent = video.paused ? '▶' : '⏸';
  };

  playButton.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });

  container.querySelector('[data-custom="rewind"]').addEventListener('click', () => {
    video.currentTime = Math.max(0, video.currentTime - 10);
  });

  container.querySelector('[data-custom="forward"]').addEventListener('click', () => {
    video.currentTime = Math.min(video.duration || Infinity, video.currentTime + 10);
  });

  video.addEventListener('play', updatePlayButton);
  video.addEventListener('pause', updatePlayButton);
  video.addEventListener('ended', updatePlayButton);
  video.addEventListener('loadedmetadata', () => {
    duration.textContent = formatTime(video.duration);
  });
  video.addEventListener('timeupdate', () => {
    current.textContent = formatTime(video.currentTime);
    if (video.duration) progress.value = (video.currentTime / video.duration) * 100;
  });

  progress.addEventListener('input', () => {
    if (video.duration) video.currentTime = (Number(progress.value) / 100) * video.duration;
  });

  quality.addEventListener('change', () => {
    const time = video.currentTime;
    const wasPlaying = !video.paused;
    video.src = quality.value;
    video.load();
    video.addEventListener('loadedmetadata', () => {
      video.currentTime = time;
      if (wasPlaying) video.play().catch(() => {});
    }, { once: true });
  });

  subtitles.addEventListener('change', () => {
    const selected = subtitles.value === '' ? -1 : Number(subtitles.value);
    video.querySelectorAll('track').forEach((track, index) => {
      track.mode = index === selected ? 'showing' : 'disabled';
    });
  });

  speed.addEventListener('change', () => {
    video.playbackRate = Number(speed.value);
  });

  muteButton.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) {
      video.volume = 1;
      volume.value = 1;
    }
    muteButton.textContent = video.muted ? 'Mudo' : 'Som';
  });

  volume.addEventListener('input', () => {
    video.volume = Number(volume.value);
    video.muted = video.volume === 0;
    muteButton.textContent = video.muted ? 'Mudo' : 'Som';
  });

  container.querySelector('[data-custom="fullscreen"]').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else container.requestFullscreen();
  });

  video.play().catch(() => {});
}

async function openPlayer(item) {
  if (item.videoFiles) {
    openCustomPlayer(item);
    return;
  }
  elements.playerContent.className = 'video-wrap';
  elements.playerTitle.textContent = item.title;
  elements.playerEyebrow.textContent = 'Trailer oficial';
  elements.playerContent.innerHTML = '<div class="player-message">Buscando trailer oficial...</div>';
  elements.playerDialog.showModal();
  let trailer = item.trailer;
  if (!trailer && state.apiKey) {
    try {
      const raw = await api(`/${item.mediaType}/${item.id}`, { append_to_response: 'videos' });
      trailer = pickTrailer(raw.videos);
    } catch (error) {
      elements.playerContent.innerHTML = `<div class="player-message">${escapeHtml(error.message)}</div>`;
      return;
    }
  }
  if (trailer) {
    elements.playerContent.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(trailer)}?autoplay=1&rel=0" title="Trailer de ${escapeHtml(item.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    elements.playerContent.innerHTML = `<div class="player-message"><p>Nenhum trailer oficial foi encontrado.</p><a class="button button-primary" href="${escapeHtml(legalUrl(item))}" target="_blank" rel="noopener noreferrer">Ver opções legais de streaming</a></div>`;
  }
}

function renderProfiles() {
  elements.profilesList.innerHTML = state.profiles.map(profile => {
    const count = Object.keys(state.watchlists[profile.id] || {}).length;
    const avatar = profile.avatar
      ? `<span class="avatar"><img src="${escapeHtml(profile.avatar)}" alt="" /></span>`
      : `<span class="avatar">${escapeHtml(profile.name[0])}</span>`;
    return `<div class="profile-item"><button class="profile-option ${profile.id === state.activeProfile ? 'active' : ''}" data-action="select-profile" data-profile="${escapeHtml(profile.id)}">${avatar}<span><strong>${escapeHtml(profile.name)}</strong><small>${count} título(s) na lista</small></span></button><div class="profile-item-actions"><button class="icon-button" data-action="edit-profile" data-profile="${escapeHtml(profile.id)}" aria-label="Editar ${escapeHtml(profile.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16-.8 4.8L8 20 19 9l-4-4L4 16Zm9-9 4 4" /></svg></button><button class="icon-button" data-action="delete-profile" data-profile="${escapeHtml(profile.id)}" aria-label="Excluir ${escapeHtml(profile.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5m4-5v5" /></svg></button></div></div>`;
  }).join('');
}

function renderAvatarChoices() {
  elements.avatarChoices.innerHTML = availableAvatars.map((avatar, index) => `
    <label class="avatar-choice">
      <input type="radio" name="avatar" value="${escapeHtml(avatar)}" ${index === 0 ? 'checked' : ''} />
      <img src="${escapeHtml(avatar)}" alt="Foto de perfil ${index + 1}" />
    </label>
  `).join('');
}

function renderEditAvatarChoices(selectedAvatar) {
  elements.editAvatarChoices.innerHTML = availableAvatars.map((avatar, index) => `
    <label class="avatar-choice">
      <input type="radio" name="edit-avatar" value="${escapeHtml(avatar)}" ${avatar === selectedAvatar ? 'checked' : ''} />
      <img src="${escapeHtml(avatar)}" alt="Foto de perfil ${index + 1}" />
    </label>
  `).join('');
}

function updateProfileHeader() {
  const profile = state.profiles.find(entry => entry.id === state.activeProfile) || state.profiles[0];
  if (!profile) return;
  elements.profileName.textContent = profile.name;
  elements.profileAvatar.innerHTML = profile.avatar
    ? `<img src="${escapeHtml(profile.avatar)}" alt="" />`
    : escapeHtml(profile.name[0]);
}

function setActiveNav() {
  const activeFilter = state.filter === 'genero' ? 'generos' : state.filter;
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', !state.query && link.dataset.filter === activeFilter);
  });
}

function refreshCurrentView() {
  if (state.query) renderResults(`Resultados para “${state.query}”`, state.items);
  else if (state.filter === 'lista') renderList();
  else renderCatalog();
}

function toggleList(item) {
  const key = itemKey(item);
  const list = state.watchlists[state.activeProfile] || {};
  if (list[key]) {
    delete list[key];
    showToast(`${item.title} removido da lista.`);
  } else {
    list[key] = item;
    showToast(`${item.title} adicionado à lista.`);
  }
  state.watchlists[state.activeProfile] = list;
  localStorage.setItem(WATCHLIST_STORAGE, JSON.stringify(state.watchlists));
  refreshCurrentView();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('visible');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => elements.toast.classList.remove('visible'), 2800);
}

function debounce(callback, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => callback(...args), delay);
  };
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;
  const action = trigger.dataset.action;
  if (action === 'home') {
    event.preventDefault();
    state.filter = 'inicio';
    state.selectedGenre = null;
    state.query = '';
    elements.search.value = '';
    setActiveNav();
    loadCatalog();
  } else if (action === 'filter') {
    state.filter = trigger.dataset.filter;
    state.selectedGenre = null;
    state.query = '';
    elements.search.value = '';
    setActiveNav();
    loadCatalog();
  } else if (action === 'retry') {
    loadCatalog();
  } else if (action === 'settings') {
    elements.tmdbKey.value = '';
    elements.tmdbKey.placeholder = state.apiKey ? 'Chave salva no navegador' : 'Cole sua chave da API';
    elements.settingsDialog.showModal();
  } else if (action === 'clear-key') {
    localStorage.removeItem(API_KEY_STORAGE);
    state.apiKey = '';
    elements.settingsDialog.close();
    renderSetup();
    showToast('Chave do TMDB removida.');
  } else if (action === 'profiles') {
    renderProfiles();
    renderAvatarChoices();
    elements.profilesDialog.showModal();
  } else if (action === 'select-profile') {
    state.activeProfile = trigger.dataset.profile;
    localStorage.setItem(PROFILE_STORAGE, state.activeProfile);
    updateProfileHeader();
    elements.profilesDialog.close();
    refreshCurrentView();
  } else if (action === 'edit-profile') {
    const profile = state.profiles.find(entry => entry.id === trigger.dataset.profile);
    if (!profile) return;
    elements.editProfileId.value = profile.id;
    elements.editProfileName.value = profile.name;
    renderEditAvatarChoices(profile.avatar);
    elements.editProfileForm.hidden = false;
    elements.editProfileForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else if (action === 'cancel-edit') {
    elements.editProfileForm.hidden = true;
    elements.editProfileForm.reset();
  } else if (action === 'delete-profile') {
    const profile = state.profiles.find(entry => entry.id === trigger.dataset.profile);
    if (!profile) return;
    if (state.profiles.length <= 1) {
      showToast('Mantenha pelo menos um perfil.');
      return;
    }
    if (!confirm(`Excluir o perfil ${profile.name}? A lista desse perfil também será removida.`)) return;
    state.profiles = state.profiles.filter(entry => entry.id !== profile.id);
    delete state.watchlists[profile.id];
    localStorage.setItem(PROFILE_LIST_STORAGE, JSON.stringify(state.profiles));
    localStorage.setItem(WATCHLIST_STORAGE, JSON.stringify(state.watchlists));
    if (state.activeProfile === profile.id) {
      state.activeProfile = state.profiles[0].id;
      localStorage.setItem(PROFILE_STORAGE, state.activeProfile);
    }
    elements.editProfileForm.hidden = true;
    renderProfiles();
    updateProfileHeader();
    refreshCurrentView();
    showToast('Perfil excluído.');
  } else if (action === 'select-genre') {
    state.selectedGenre = {
      id: trigger.dataset.genreId,
      name: trigger.dataset.genreName,
      mediaType: trigger.dataset.mediaType
    };
    state.filter = 'genero';
    state.query = '';
    elements.search.value = '';
    setActiveNav();
    loadCatalog();
  } else if (action === 'details') {
    const item = findItem(trigger.dataset.key);
    if (item) openDetails(item);
  } else if (action === 'play') {
    const item = findItem(trigger.dataset.key);
    if (item) openPlayer(item);
  } else if (action === 'toggle-list') {
    const item = findItem(trigger.dataset.key);
    if (item) toggleList(item);
  } else if (action === 'close-details') {
    elements.detailsDialog.close();
  } else if (action === 'close-profiles') {
    elements.profilesDialog.close();
  } else if (action === 'close-settings') {
    elements.settingsDialog.close();
  } else if (action === 'close-player') {
    elements.playerDialog.close();
    elements.playerContent.innerHTML = '';
  }
});

elements.settingsForm.addEventListener('submit', event => {
  event.preventDefault();
  const key = elements.tmdbKey.value.trim();
  if (!key) {
    showToast('Informe uma chave da API do TMDB.');
    return;
  }
  localStorage.setItem(API_KEY_STORAGE, key);
  state.apiKey = key;
  elements.settingsDialog.close();
  loadCatalog();
});

elements.editProfileForm.addEventListener('submit', event => {
  event.preventDefault();
  const profile = state.profiles.find(entry => entry.id === elements.editProfileId.value);
  if (!profile) return;
  const name = elements.editProfileName.value.trim();
  const avatar = elements.editProfileForm.querySelector('input[name="edit-avatar"]:checked')?.value;
  if (name) profile.name = name;
  if (avatar) profile.avatar = avatar;
  localStorage.setItem(PROFILE_LIST_STORAGE, JSON.stringify(state.profiles));
  elements.editProfileForm.hidden = true;
  renderProfiles();
  updateProfileHeader();
  showToast('Perfil atualizado.');
});

elements.profileForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = elements.newProfileName.value.trim();
  if (!name) return;
  const avatar = elements.profileForm.querySelector('input[name="avatar"]:checked')?.value || availableAvatars[0];
  state.profiles.push({ id: `perfil-${Date.now()}`, name, avatar });
  localStorage.setItem(PROFILE_LIST_STORAGE, JSON.stringify(state.profiles));
  elements.profileForm.reset();
  renderAvatarChoices();
  renderProfiles();
  showToast(`Perfil ${name} criado.`);
});

elements.search.addEventListener('input', debounce(event => {
  const query = event.target.value.trim();
  state.query = query.length >= 2 ? query : '';
  if (query && query.length < 2) {
    renderMessage('Digite mais caracteres', 'Digite pelo menos 2 letras para buscar.');
    return;
  }
  setActiveNav();
  loadCatalog();
}, 450));

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});

const intro = document.querySelector('#intro');
if (intro) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) intro.remove();
  else setTimeout(() => intro.remove(), 1900);
}

if (!Array.isArray(state.profiles) || state.profiles.length === 0) {
  state.profiles = defaultProfiles;
}
if (!state.profiles.some(profile => profile.id === state.activeProfile)) {
  state.activeProfile = state.profiles[0].id;
  localStorage.setItem(PROFILE_STORAGE, state.activeProfile);
}
localStorage.setItem(PROFILE_LIST_STORAGE, JSON.stringify(state.profiles));
renderFreeRow();
updateProfileHeader();
setActiveNav();
if (state.apiKey) loadCatalog();
else renderSetup();
