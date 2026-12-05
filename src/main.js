import './styles.css';
import './monitoring.css';
import Chart from 'chart.js/auto';

const updates = [
  {
    id: 'google-pixel-nov-2026',
    brand: 'Google',
    model: 'Pixel 9 Pro',
    kind: 'Téléphone',
    version: 'Pixel Update · novembre 2026',
    date: '2026-11-03',
    size: '1,8 Go',
    security: 'Élevé',
    status: 'review',
    tags: ['Sécurité', 'Stabilité'],
    summary: 'Correctifs de sécurité et améliorations de stabilité pour les appareils Pixel pris en charge.',
    changes: ['Renforcement de la sécurité du système', 'Amélioration de la fiabilité du réseau', 'Optimisation de la consommation en veille'],
    source: 'https://support.google.com/pixelphone/thread/477214134/google-pixel-update-november-2026?hl=en',
    sourceName: 'Google Pixel Help — publication officielle'
  },
  {
    id: 'samsung-tab-oct-2026',
    brand: 'Samsung',
    model: 'Galaxy Tab S10 Ultra',
    kind: 'Tablette',
    version: 'SMR · correctif novembre 2026',
    date: '2026-11-03',
    size: '2,4 Go',
    security: 'Élevé',
    status: 'review',
    tags: ['One UI', 'Sécurité'],
    summary: 'Publication Samsung Mobile Security Release de novembre 2026, avec des correctifs Google et Samsung pour les modèles éligibles.',
    changes: ['Nouvelles options de personnalisation', 'Correctifs du système et de la connectivité', 'Amélioration de la gestion de la batterie'],
    source: 'https://security.samsungmobile.com/securityUpdate.smsb',
    sourceName: 'Samsung Mobile Security'
  },
  {
    id: 'apple-ipad-dec-2026',
    brand: 'Apple',
    model: 'iPad Pro 11 pouces',
    kind: 'Tablette',
    version: 'iPadOS 27.2.1 · correctif de sécurité',
    date: '2026-11-09',
    size: '1,2 Go',
    security: 'Critique',
    status: 'review',
    tags: ['Sécurité', 'iPadOS'],
    summary: 'Publication Apple listant iPadOS 27.2.1 et les modèles d’iPad concernés. La compatibilité exacte dépend de la génération.',
    changes: ['Correctifs de sécurité', 'Améliorations de compatibilité applicative', 'Stabilité générale'],
    source: 'https://support.apple.com/en-us/100100',
    sourceName: 'Apple Security Releases'
  },
  {
    id: 'cidea-cm10017-dec-2026',
    brand: 'Cidea',
    model: 'CM10017 Ultra',
    kind: 'Tablette',
    version: 'Android · mise à jour fabricant à vérifier',
    date: '2026-12-02',
    size: '2,0 Go',
    security: 'À confirmer',
    status: 'compatible',
    tags: ['Votre appareil', 'À confirmer'],
    summary: 'Entrée préparée pour votre tablette Cidea. Aucun firmware ne sera proposé tant qu’une source officielle n’est pas confirmée.',
    changes: ['Catalogue UpdateHub : appareil détecté', 'Vérification de la compatibilité requise', 'Installation directe désactivée par sécurité'],
    source: 'https://cidealife.com/products/cm10017-ultra',
    sourceName: 'Cidea — fiche officielle'
  },
  {
    id: 'xiaomi-14-nov-2026',
    brand: 'Xiaomi',
    model: 'Xiaomi 14',
    kind: 'Téléphone',
    version: 'HyperOS · correctif novembre 2026',
    date: '2026-11-18',
    size: '3,1 Go',
    security: 'Modéré',
    status: 'review',
    tags: ['HyperOS', 'Optimisation'],
    summary: 'Fiche de démonstration pour le catalogue multi-marques, avec lien vers l’assistance officielle Xiaomi.',
    changes: ['Fluidité de l’interface', 'Optimisation des services système', 'Correctifs de sécurité'],
    source: 'https://trust.mi.com/misrc/updates',
    sourceName: 'Xiaomi Security Center'
  },
  {
    id: 'surface-pro-dec-2026',
    brand: 'Microsoft',
    model: 'Surface Pro',
    kind: 'Tablette',
    version: 'Windows · firmware et pilotes',
    date: '2026-11-07',
    size: '840 Mo',
    security: 'Modéré',
    status: 'review',
    tags: ['Firmware', 'Pilotes'],
    summary: 'Fiche de démonstration pour le catalogue des mises à jour Surface.',
    changes: ['Pilotes système', 'Fiabilité du démarrage', 'Compatibilité matérielle'],
    source: 'https://learn.microsoft.com/surface/manage-surface-driver-and-firmware-updates',
    sourceName: 'Microsoft Surface support'
  },
  {
    id: 'xiaomi-tablet-security-2026',
    brand: 'Xiaomi',
    model: 'Tablettes Xiaomi · référentiel sécurité',
    kind: 'Tablette',
    version: 'Centre de sécurité · publication à vérifier',
    date: '2026-12-02',
    size: '—',
    security: 'À confirmer',
    status: 'review',
    tags: ['Xiaomi Security', 'Référentiel'],
    summary: 'Le centre de sécurité Xiaomi couvre les smartphones et tablettes. La version exacte dépend du modèle et de la région.',
    changes: ['Source officielle Xiaomi reliée', 'Compatibilité à vérifier par modèle', 'Aucun téléchargement automatique'],
    source: 'https://trust.mi.com/misrc/updates',
    sourceName: 'Xiaomi Security Updates'
  },
  {
    id: 'oneplus-tablet-security-2026',
    brand: 'OnePlus',
    model: 'OnePlus Pad · référentiel sécurité',
    kind: 'Tablette',
    version: 'Product Security Update Period · 3 ans minimum',
    date: '2026-12-02',
    size: '—',
    security: 'À confirmer',
    status: 'review',
    tags: ['OnePlus Security', 'Politique'],
    summary: 'OnePlus publie sa période minimale de correctifs pour les smartphones et tablettes. La disponibilité réelle dépend du modèle et de la région.',
    changes: ['Politique de support officielle', 'Vérification du produit requise', 'Aucun firmware d’une autre marque'],
    source: 'https://www.oneplus.com/uk/psti',
    sourceName: 'OnePlus Product Security Update Period'
  },
  {
    id: 'lenovo-yoga-tab-2026',
    brand: 'Lenovo',
    model: 'Yoga Tab Plus',
    kind: 'Tablette',
    version: 'Android 17 · plan OTA 2026 Q3',
    date: '2026-09-30',
    size: '—',
    security: 'À confirmer',
    status: 'review',
    tags: ['OTA', 'Matrice Lenovo'],
    summary: 'Lenovo publie une matrice par modèle avec les plans Android et la fin du support sécurité. La région et la variante doivent être contrôlées.',
    changes: ['Plan de mise à niveau par modèle', 'Date et région à confirmer', 'Sauvegarde recommandée avant OTA'],
    source: 'https://support.lenovo.com/gb/en/solutions/ht501098',
    sourceName: 'Lenovo Android Upgrade Matrix'
  }
];

let officialFeeds = [
  {
    brand: 'Apple',
    code: 'A',
    cadence: 'Publications Apple',
    last: 'iPadOS 27.2.1 · 09 nov. 2026',
    detail: 'Versions iPadOS, modèles éligibles et contenu de sécurité',
    status: 'Connecté',
    source: 'https://support.apple.com/en-us/100100'
  },
  {
    brand: 'Samsung',
    code: 'S',
    cadence: 'Bulletin SMR mensuel',
    last: 'SMR novembre 2026 · 03 nov. 2026',
    detail: 'Correctifs Google/Samsung et périmètre par modèle',
    status: 'Connecté',
    source: 'https://security.samsungmobile.com/securityUpdate.smsb'
  },
  {
    brand: 'Google',
    code: 'G',
    cadence: 'Pixel Update mensuel',
    last: 'Pixel Update novembre 2026 · 03 nov. 2026',
    detail: 'Correctifs Pixel et disponibilité par appareil',
    status: 'Connecté',
    source: 'https://support.google.com/pixelphone/thread/477214134/google-pixel-update-november-2026?hl=en'
  },
  {
    brand: 'Xiaomi',
    code: 'X',
    cadence: 'Centre de sécurité Xiaomi',
    last: 'Smartphones et tablettes · référentiel',
    detail: 'Bulletins de sécurité et liens vers les ressources Xiaomi',
    status: 'Connecté',
    source: 'https://trust.mi.com/misrc/updates'
  },
  {
    brand: 'OnePlus',
    code: 'O',
    cadence: 'Product Security Update Period',
    last: 'Tablettes · 3 ans minimum',
    detail: 'Période officielle de support et portail de sécurité OnePlus',
    status: 'Connecté',
    source: 'https://www.oneplus.com/uk/psti'
  },
  {
    brand: 'Lenovo',
    code: 'L',
    cadence: 'Matrice de mise à niveau Android',
    last: 'Yoga Tab Plus · Android 17 prévu 2026 Q3',
    detail: 'Plans OTA par modèle et fin de maintenance sécurité',
    status: 'Connecté',
    source: 'https://support.lenovo.com/gb/en/solutions/ht501098'
  }
];

let feedMode = 'fallback';
let monitorSnapshots = [];
let monitorSummary = null;
let monitorLoading = false;
let monitoringCharts = [];

const devices = [
  { id: 'cidea', brand: 'Cidea', model: 'CM10017 Ultra', type: 'Tablette', platform: 'Android', icon: '▣' },
  { id: 'pixel', brand: 'Google', model: 'Pixel 9 Pro', type: 'Téléphone', platform: 'Android', icon: '◈' },
  { id: 'ipad', brand: 'Apple', model: 'iPad Pro 11 pouces', type: 'Tablette', platform: 'iPadOS', icon: '▱' },
  { id: 'galaxy', brand: 'Samsung', model: 'Galaxy Tab S10 Ultra', type: 'Tablette', platform: 'Android', icon: '▤' }
];

const storedSettings = JSON.parse(localStorage.getItem('updatehub-settings') || 'null');
const settings = storedSettings || { theme: 'light', wifiOnly: true, notifications: false, autoRefresh: true };
if (!localStorage.getItem('updatehub-light-theme-v1')) {
  settings.theme = 'light';
  localStorage.setItem('updatehub-settings', JSON.stringify(settings));
  localStorage.setItem('updatehub-light-theme-v1', '1');
}

const state = {
  query: '',
  brand: 'Toutes les marques',
  kind: 'Tous les appareils',
  security: 'Tous les niveaux',
  sort: 'recent',
  view: 'home',
  selected: null,
  monitorDays: 7,
  device: JSON.parse(localStorage.getItem('updatehub-device') || 'null') || devices[0],
  settings
};

const app = document.querySelector('#app');

function esc(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function formatDate(date) {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`));
}

function filteredUpdates() {
  const term = state.query.trim().toLowerCase();
  return updates.filter((item) => {
    const matchesTerm = !term || [item.brand, item.model, item.version, item.summary, ...item.tags].join(' ').toLowerCase().includes(term);
    const matchesBrand = state.brand === 'Toutes les marques' || item.brand === state.brand;
    const matchesKind = state.kind === 'Tous les appareils' || item.kind === state.kind;
    const matchesSecurity = state.security === 'Tous les niveaux' || item.security === state.security;
    return matchesTerm && matchesBrand && matchesKind && matchesSecurity;
  }).sort((a, b) => state.sort === 'recent' ? b.date.localeCompare(a.date) : a.brand.localeCompare(b.brand));
}

function isCompatible(item) {
  return item.brand === state.device.brand && item.model === state.device.model;
}

function securityClass(level) {
  return ({ Critique: 'critical', Élevé: 'high', Modéré: 'medium', 'À confirmer': 'unknown' })[level] || 'unknown';
}

function navItem(view, icon, label) {
  return `<button class="nav-item ${state.view === view ? 'active' : ''}" data-view="${view}" aria-label="${label}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`;
}

function renderShell(content) {
  const compatibleCount = updates.filter(isCompatible).length;
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand-lockup">
          <div class="brand-mark"><span></span><span></span><span></span></div>
          <div><div class="brand-name">UpdateHub</div><div class="brand-caption">OFFICIAL TRACKER</div></div>
        </div>
        <div class="sidebar-label">ESPACE DE TRAVAIL</div>
        <nav class="nav-stack">
          ${navItem('home', '⌂', 'Vue d’ensemble')}
          ${navItem('catalogue', '◫', 'Catalogue')}
          ${navItem('monitor', '◌', 'Surveillance')}
          ${navItem('device', '▣', 'Mon appareil')}
        </nav>
        <div class="sidebar-label lower-label">SYSTÈME</div>
        <nav class="nav-stack">
          ${navItem('settings', '⚙', 'Paramètres')}
        </nav>
        <div class="sidebar-footer">
          <div class="connection-dot"><i></i> Sources officielles uniquement</div>
          <div class="version-note">Version 0.1 · aperçu sécurisé</div>
        </div>
      </aside>
      <main class="main-content">
        <header class="topbar">
          <div class="mobile-brand"><div class="brand-mark"><span></span><span></span><span></span></div><strong>UpdateHub</strong></div>
          <div class="topbar-status"><span class="live-dot"></span> ${feedMode === 'live' ? 'Flux serveur actualisés' : 'Catalogue local'} <strong>${feedMode === 'live' ? 'maintenant' : 'repli sécurisé'}</strong></div>
          <button class="device-pill" data-view="device"><span class="device-pill-icon">${state.device.icon}</span><span><small>APPAREIL SÉLECTIONNÉ</small>${esc(state.device.brand)} ${esc(state.device.model)}</span><b>⌄</b></button>
        </header>
        <div class="page-wrap">${content}</div>
        <nav class="bottom-nav">${navItem('home', '⌂', 'Accueil')}${navItem('catalogue', '◫', 'Catalogue')}${navItem('monitor', '◌', 'Surveillance')}${navItem('device', '▣', 'Appareil')}${navItem('settings', '⚙', 'Réglages')}</nav>
      </main>
      <div id="modal-root"></div>
      <div id="toast-root" aria-live="polite"></div>
    </div>`;
  bindShellEvents();
}

function homeView() {
  const recent = filteredUpdates().slice(0, 4);
  const compatible = updates.filter(isCompatible);
  return `
    <section class="hero-block">
      <div class="eyebrow"><span class="pulse-ring"></span> CENTRE DE CONTRÔLE DES MISES À JOUR</div>
      <h1>Votre appareil,<br /><em>toujours au courant.</em></h1>
      <p class="hero-copy">Un seul endroit pour repérer les mises à jour publiées par les fabricants. Vérifiées, lisibles et sans installation risquée.</p>
      <div class="hero-actions"><button class="primary-btn" data-view="catalogue"><span>⌕</span> Explorer le catalogue</button><button class="ghost-btn" data-view="device">Configurer mon appareil <span>→</span></button></div>
      <div class="hero-orbit"><div class="orbit-core"><span>✓</span><small>SYNC</small></div><div class="orbit-line orbit-one"></div><div class="orbit-line orbit-two"></div><div class="orbit-node node-a">A</div><div class="orbit-node node-b">S</div><div class="orbit-node node-c">G</div></div>
    </section>
    ${feedSection('FLUX PRIORITAIRES', 'Sources officielles actives')}
    <section class="metrics-row">
      <div class="metric-card"><div class="metric-label">MISES À JOUR SUIVIES</div><div class="metric-value">${updates.length}<span> sources</span></div><div class="metric-meta positive">↑ catalogue multi-marques</div></div>
      <div class="metric-card accent-card"><div class="metric-label">POUR VOTRE APPAREIL</div><div class="metric-value">${compatible.length}<span> résultat${compatible.length > 1 ? 's' : ''}</span></div><div class="metric-meta cyan">◆ ${esc(state.device.brand)} ${esc(state.device.model)}</div></div>
      <div class="metric-card"><div class="metric-label">NIVEAU DE VIGILANCE</div><div class="metric-value">Sûr</div><div class="metric-meta muted">Installation directe désactivée</div></div>
    </section>
    <section class="section-heading"><div><div class="eyebrow small">FIL D’ACTUALITÉ</div><h2>Les dernières publications</h2></div><button class="text-btn" data-view="catalogue">Voir tout <span>→</span></button></section>
    <section class="update-list compact-list">${recent.map(updateCard).join('')}</section>
    <div class="disclaimer"><span class="info-icon">i</span><div><strong>Catalogue de démonstration</strong><p>Les fiches affichées sont des exemples reliés aux pages officielles des fabricants. La version connectée aux flux en direct sera activée avant toute publication.</p></div></div>`;
}

function updateCard(item) {
  const compatible = isCompatible(item);
  return `<article class="update-card ${compatible ? 'is-compatible' : ''}" data-update="${item.id}">
    <div class="card-brand-logo brand-${item.brand.toLowerCase()}" aria-hidden="true">${item.brand.slice(0, 1)}</div>
    <div class="update-main"><div class="update-kicker"><span>${esc(item.brand)}</span><i>•</i><span>${esc(item.kind)}</span>${compatible ? '<b class="compat-badge">VOTRE APPAREIL</b>' : ''}</div><h3>${esc(item.model)}</h3><p>${esc(item.version)}</p></div>
    <div class="update-side"><span class="security-pill security-${securityClass(item.security)}"><i></i>${esc(item.security)}</span><time>${formatDate(item.date)}</time><span class="card-arrow">↗</span></div>
  </article>`;
}

function feedSection(label, title) {
  return `<section class="feed-section"><div class="section-heading feed-heading"><div><div class="eyebrow small">${label}</div><h2>${title}</h2></div><span class="feed-count"><span class="live-dot"></span> ${officialFeeds.length}/${officialFeeds.length} ${feedMode === 'live' ? 'en direct' : 'mode local'}</span></div><div class="feed-grid">${officialFeeds.map((feed) => `<a class="feed-card" href="${esc(feed.source)}" target="_blank" rel="noopener noreferrer"><div class="feed-card-top"><span class="feed-logo brand-${feed.brand.toLowerCase()}">${feed.code}</span><span class="feed-status"><i></i>${feed.status}</span></div><strong>${feed.brand}</strong><small>${feed.cadence}</small><p>${feed.last}</p><div class="feed-detail">${feed.detail}<span>↗</span></div></a>`).join('')}</div></section>`;
}

function catalogueView() {
  const items = filteredUpdates();
  const brands = [...new Set(updates.map((item) => item.brand))];
  return `<section class="page-header"><div><div class="eyebrow small">CATALOGUE UNIVERSEL</div><h1>Publications officielles</h1><p>Recherchez par marque, modèle ou version. Chaque fiche renvoie vers sa source fabricant.</p></div><div class="sync-chip"><span class="live-dot"></span> 3 flux prioritaires</div></section>
    ${feedSection('SURVEILLANCE DES SOURCES', 'Flux Apple, Samsung et Google')}
    <section class="filter-bar"><label class="search-box"><span>⌕</span><input id="search-input" type="search" value="${esc(state.query)}" placeholder="Rechercher une marque, un modèle…" /></label><select id="brand-filter"><option>Toutes les marques</option>${brands.map((b) => `<option ${state.brand === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select><select id="kind-filter"><option>Tous les appareils</option><option ${state.kind === 'Téléphone' ? 'selected' : ''}>Téléphone</option><option ${state.kind === 'Tablette' ? 'selected' : ''}>Tablette</option></select><select id="security-filter"><option>Tous les niveaux</option><option ${state.security === 'Critique' ? 'selected' : ''}>Critique</option><option ${state.security === 'Élevé' ? 'selected' : ''}>Élevé</option><option ${state.security === 'Modéré' ? 'selected' : ''}>Modéré</option><option ${state.security === 'À confirmer' ? 'selected' : ''}>À confirmer</option></select></section>
    <div class="results-line"><span><strong>${items.length}</strong> publication${items.length > 1 ? 's' : ''} dans le catalogue</span><button class="sort-btn" id="sort-btn">${state.sort === 'recent' ? 'Plus récent' : 'Marque A–Z'} <span>↕</span></button></div>
    <section class="update-list">${items.length ? items.map(updateCard).join('') : '<div class="empty-state"><span>⌕</span><h3>Aucun résultat</h3><p>Essayez un autre modèle ou réinitialisez les filtres.</p><button class="ghost-btn" id="reset-filters">Réinitialiser</button></div>'}</section>`;
}

function deviceView() {
  return `<section class="page-header"><div><div class="eyebrow small">COMPATIBILITÉ</div><h1>Mon appareil</h1><p>Sélectionnez un appareil pour voir uniquement les mises à jour qui peuvent lui correspondre.</p></div><div class="safe-chip"><span>✓</span> Vérification stricte</div></section>
    <section class="device-layout"><div class="device-panel"><div class="panel-top"><span class="panel-label">APPAREIL ACTIF</span><span class="status-live"><i></i> Profil local</span></div><div class="device-hero"><div class="big-device-icon">${state.device.icon}</div><div><div class="device-brand">${esc(state.device.brand)}</div><h2>${esc(state.device.model)}</h2><p>${esc(state.device.type)} · ${esc(state.device.platform)}</p></div></div><div class="device-check"><div class="check-icon">✓</div><div><strong>Profil prêt</strong><p>Les résultats seront comparés à la marque et au modèle sélectionnés.</p></div></div><button class="primary-btn full" id="detect-device">⌁ Détecter mon appareil</button></div><div class="device-picker"><div class="panel-label">CHOISIR UN APPAREIL DE TEST</div>${devices.map((device) => `<button class="device-option ${device.id === state.device.id ? 'selected' : ''}" data-device="${device.id}"><span class="option-icon">${device.icon}</span><span><strong>${esc(device.brand)} ${esc(device.model)}</strong><small>${esc(device.type)} · ${esc(device.platform)}</small></span>${device.id === state.device.id ? '<b>✓</b>' : '<span>›</span>'}</button>`).join('')}</div></section>
    <section class="section-heading device-results-heading"><div><div class="eyebrow small">RÉSULTAT DU CONTRÔLE</div><h2>Correspondances trouvées</h2></div><span class="result-count">${updates.filter(isCompatible).length} compatible${updates.filter(isCompatible).length > 1 ? 's' : ''}</span></section><section class="update-list">${updates.filter(isCompatible).map(updateCard).join('') || '<div class="empty-state"><h3>Aucune correspondance</h3><p>Nous n’avons pas trouvé de fiche pour cet appareil.</p></div>'}</section>`;
}

function formatDateTime(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(value));
}

function renderMonitoringCharts() {
  monitoringCharts.forEach((chart) => chart.destroy());
  monitoringCharts = [];
  if (state.view !== 'monitor') return;
  const latencyCanvas = document.querySelector('#latency-chart');
  const availabilityCanvas = document.querySelector('#availability-chart');
  if (!latencyCanvas || !availabilityCanvas) return;

  const history = monitorSnapshots.slice(-24);
  const labels = history.map((snapshot) => formatDateTime(snapshot.checkedAt));
  const colors = { apple: '#f5b84b', samsung: '#67d5ff', google: '#a78bfa' };
  monitoringCharts.push(new Chart(latencyCanvas, {
    type: 'line',
    data: {
      labels,
      datasets: ['apple', 'samsung', 'google'].map((provider) => ({
        label: provider[0].toUpperCase() + provider.slice(1),
        data: history.map((snapshot) => snapshot.checks?.find((check) => check.name === provider)?.latencyMs ?? null),
        borderColor: colors[provider],
        backgroundColor: `${colors[provider]}22`,
        pointRadius: 3,
        tension: 0.35,
        spanGaps: true
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#aab4c7', usePointStyle: true } } },
      scales: {
        x: { ticks: { color: '#77839a', maxRotation: 0, maxTicksLimit: 6 }, grid: { color: '#ffffff0d' } },
        y: { beginAtZero: true, title: { display: true, text: 'ms', color: '#77839a' }, ticks: { color: '#77839a' }, grid: { color: '#ffffff0d' } }
      }
    }
  }));

  const providers = ['apple', 'samsung', 'google'];
  const availability = providers.map((provider) => monitorSummary?.connectors?.[provider]?.availability ?? 0);
  monitoringCharts.push(new Chart(availabilityCanvas, {
    type: 'bar',
    data: {
      labels: providers.map((provider) => provider[0].toUpperCase() + provider.slice(1)),
      datasets: [{ label: 'Disponibilité (%)', data: availability, backgroundColor: providers.map((provider) => colors[provider]), borderRadius: 8, borderSkipped: false }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#aab4c7' }, grid: { display: false } },
        y: { min: 0, max: 100, ticks: { color: '#77839a', callback: (value) => `${value}%` }, grid: { color: '#ffffff0d' } }
      }
    }
  }));
}

function monitoringView() {
  const latest = monitorSnapshots.at(-1);
  const checks = Object.fromEntries((latest?.checks || []).map((check) => [check.name, check]));
  const providers = ['apple', 'samsung', 'google'];
  const overallOk = latest?.healthy === true;
  const stateLabel = latest ? (overallOk ? 'Tous les systèmes sont sains' : 'Incident détecté') : 'En attente du premier contrôle';
  const history = [...monitorSnapshots].reverse().slice(0, 12);
  return `<section class="page-header"><div><div class="eyebrow small">OBSERVABILITÉ</div><h1>Surveillance des connecteurs</h1><p>Suivez la disponibilité de l’API et des sources officielles sans déclencher d’installation système.</p></div><div class="${overallOk ? 'safe-chip' : 'sync-chip'}"><span>${overallOk ? '✓' : '!'}</span> ${latest ? (overallOk ? 'Opérationnel' : 'Incident') : 'Pas encore contrôlé'}</div></section>
    <section class="monitor-summary"><div class="monitor-hero ${overallOk ? 'is-ok' : 'is-down'}"><div class="monitor-orb">${latest ? (overallOk ? '✓' : '!') : '…'}</div><div><div class="panel-label">ÉTAT GLOBAL</div><h2>${stateLabel}</h2><p>${latest ? `Dernier contrôle : ${formatDateTime(latest.checkedAt)}` : 'Lancez le moniteur planifié pour alimenter cet historique.'}</p></div></div><div class="monitor-meta"><div><span>CONTRÔLES CONSERVÉS</span><strong>${monitorSnapshots.length}</strong></div><div><span>DERNIÈRE TRANSITION</span><strong>${latest?.event || '—'}</strong></div><div><span>SOURCE</span><strong>${monitorSnapshots.length ? 'API monitor' : 'En attente'}</strong></div></div></section>
    <section class="monitor-provider-grid">${providers.map((provider) => { const check = checks[provider]; const summary = monitorSummary?.connectors?.[provider]; const ok = check?.ok === true; return `<article class="monitor-provider ${ok ? 'is-ok' : check ? 'is-down' : ''}"><div class="monitor-provider-head"><span class="feed-logo brand-${provider}">${provider.slice(0, 1).toUpperCase()}</span><span class="monitor-badge"><i></i>${check ? (ok ? 'OK' : 'Panne') : 'Inconnu'}</span></div><strong>${provider === 'apple' ? 'Apple' : provider === 'samsung' ? 'Samsung' : 'Google'}</strong><p>${esc(check?.detail || 'Aucune vérification enregistrée')}</p><small>${summary?.averageLatencyMs != null ? `Moyenne ${summary.averageLatencyMs} ms · Disponibilité ${summary.availability}%` : 'Mesures en attente'}</small></article>`; }).join('')}</section>
    <section class="monitor-charts"><article class="chart-card"><div class="section-heading"><div><div class="eyebrow small">TEMPS DE RÉPONSE</div><h2>Latence des connecteurs</h2></div><label class="period-select"><span class="sr-only">Période</span><select id="monitor-period"><option value="1" ${state.monitorDays === 1 ? 'selected' : ''}>24 h</option><option value="7" ${state.monitorDays === 7 ? 'selected' : ''}>7 jours</option><option value="30" ${state.monitorDays === 30 ? 'selected' : ''}>30 jours</option></select></label></div><div class="chart-wrap"><canvas id="latency-chart" aria-label="Graphique de latence des connecteurs"></canvas></div></article><article class="chart-card"><div class="section-heading"><div><div class="eyebrow small">FIABILITÉ</div><h2>Disponibilité</h2></div><span class="result-count">${monitorSummary?.periodDays || state.monitorDays} jour${(monitorSummary?.periodDays || state.monitorDays) > 1 ? 's' : ''}</span></div><div class="chart-wrap compact-chart"><canvas id="availability-chart" aria-label="Graphique de disponibilité des connecteurs"></canvas></div></article></section>
    <section class="monitor-history"><div class="section-heading"><div><div class="eyebrow small">HISTORIQUE</div><h2>Dernières vérifications</h2></div><span class="result-count">${monitorSnapshots.length} snapshot${monitorSnapshots.length > 1 ? 's' : ''}</span></div>${history.length ? `<div class="history-list">${history.map((snapshot) => `<div class="history-row"><span class="history-status ${snapshot.healthy ? 'ok' : 'down'}"><i></i>${snapshot.healthy ? 'Sain' : 'Incident'}</span><time>${formatDateTime(snapshot.checkedAt)}</time><span class="history-event">${snapshot.event || 'Contrôle périodique'}</span><span class="history-failures">${snapshot.checks.filter((check) => !check.ok).length ? `${snapshot.checks.filter((check) => !check.ok).length} échec(s)` : 'Aucun échec'}</span></div>`).join('')}</div>` : '<div class="empty-state"><span>◌</span><h3>Historique vide</h3><p>Exécutez <code>npm run monitor:feeds</code> pour enregistrer un premier contrôle.</p></div>'}</section>`;
}

function settingsView() {
  return `<section class="page-header"><div><div class="eyebrow small">CONFIGURATION LOCALE</div><h1>Paramètres</h1><p>Contrôlez la façon dont UpdateHub vous informe et vous protège.</p></div></section>
    <section class="settings-grid"><div class="settings-card"><div class="setting-group-title">Préférences d’affichage</div><label class="setting-row"><span><strong>Thème de l’application</strong><small>Optimisé pour les écrans de tablette</small></span><select id="theme-setting"><option value="dark" ${state.settings.theme === 'dark' ? 'selected' : ''}>Nocturne système</option><option value="light" ${state.settings.theme === 'light' ? 'selected' : ''}>Clair</option></select></label><label class="setting-row"><span><strong>Actualisation automatique</strong><small>Préparer le catalogue pour les futures sources en direct</small></span><button class="toggle ${state.settings.autoRefresh ? 'on' : ''}" data-setting="autoRefresh" aria-label="Actualisation automatique"><i></i></button></label></div><div class="settings-card"><div class="setting-group-title">Téléchargement et alertes</div><label class="setting-row"><span><strong>Wi-Fi uniquement</strong><small>Recommandé pour les fichiers de plusieurs gigaoctets</small></span><button class="toggle ${state.settings.wifiOnly ? 'on' : ''}" data-setting="wifiOnly" aria-label="Wi-Fi uniquement"><i></i></button></label><label class="setting-row"><span><strong>Alertes de disponibilité</strong><small>Notification lorsqu’une source correspond à votre profil</small></span><button class="toggle ${state.settings.notifications ? 'on' : ''}" data-setting="notifications" aria-label="Alertes de disponibilité"><i></i></button></label></div></section>
    <div class="security-note"><span class="shield">✦</span><div><strong>Protection UpdateHub</strong><p>L’application n’efface jamais les composants système. Elle ouvre uniquement les pages officielles et bloque les mises à jour dont la compatibilité exacte n’est pas confirmée.</p></div></div>`;
}

function render() {
  document.documentElement.dataset.theme = state.settings.theme;
  const content = state.view === 'catalogue' ? catalogueView() : state.view === 'monitor' ? monitoringView() : state.view === 'device' ? deviceView() : state.view === 'settings' ? settingsView() : homeView();
  renderShell(content);
  bindViewEvents();
  renderMonitoringCharts();
  if (state.view === 'monitor') loadMonitorHistory();
}

function showToast(message) {
  const root = document.querySelector('#toast-root');
  if (!root) return;
  root.innerHTML = `<div class="toast"><span>✓</span>${esc(message)}</div>`;
  setTimeout(() => { root.innerHTML = ''; }, 3200);
}

function showUpdate(item) {
  const root = document.querySelector('#modal-root');
  root.innerHTML = `<div class="modal-backdrop" data-close-modal><section class="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button class="modal-close" data-close-modal aria-label="Fermer">×</button><div class="modal-label">FICHE DE MISE À JOUR</div><div class="detail-title-row"><div class="card-brand-logo brand-${item.brand.toLowerCase()}">${item.brand.slice(0, 1)}</div><div><div class="update-kicker"><span>${esc(item.brand)}</span><i>•</i><span>${esc(item.kind)}</span></div><h2 id="detail-title">${esc(item.model)}</h2></div></div><div class="detail-version"><strong>${esc(item.version)}</strong><span>${esc(item.size)}</span></div><div class="detail-meta"><span><small>PUBLICATION</small>${formatDate(item.date)}</span><span><small>SÉCURITÉ</small>${esc(item.security)}</span><span><small>COMPATIBILITÉ</small><b class="${isCompatible(item) ? 'text-compatible' : 'text-muted'}">${isCompatible(item) ? 'Correspond à votre profil' : 'Non confirmée'}</b></span></div><p class="detail-summary">${esc(item.summary)}</p><div class="changes"><h3>Ce qui change</h3>${item.changes.map((change) => `<div><span>✓</span>${esc(change)}</div>`).join('')}</div><div class="detail-warning"><span>!</span><p><strong>Installation protégée.</strong> UpdateHub ne supprime aucun composant système et ne lance pas d’installation automatique. Vérifiez toujours la page du fabricant.</p></div><div class="modal-actions"><a class="primary-btn" href="${esc(item.source)}" target="_blank" rel="noopener noreferrer">Voir la source officielle <span>↗</span></a><button class="ghost-btn" data-close-modal>Fermer</button></div><div class="source-note">Source déclarée : ${esc(item.sourceName)}</div></section></div>`;
}

function bindShellEvents() {
  app.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => { state.view = button.dataset.view; render(); }));
  const devicePill = app.querySelector('.device-pill');
  if (devicePill) devicePill.addEventListener('click', () => { state.view = 'device'; render(); });
}

function bindViewEvents() {
  document.querySelectorAll('[data-update]').forEach((card) => card.addEventListener('click', () => { const item = updates.find((entry) => entry.id === card.dataset.update); if (item) showUpdate(item); }));
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', (event) => { if (event.target === el || el.classList.contains('modal-close')) document.querySelector('#modal-root').innerHTML = ''; }));
  const search = document.querySelector('#search-input');
  if (search) { search.addEventListener('input', (event) => { state.query = event.target.value; const cursor = event.target.selectionStart; render(); const next = document.querySelector('#search-input'); next.focus(); next.setSelectionRange(cursor, cursor); }); }
  const brand = document.querySelector('#brand-filter');
  if (brand) brand.addEventListener('change', (event) => { state.brand = event.target.value; render(); });
  const kind = document.querySelector('#kind-filter');
  if (kind) kind.addEventListener('change', (event) => { state.kind = event.target.value; render(); });
  const security = document.querySelector('#security-filter');
  if (security) security.addEventListener('change', (event) => { state.security = event.target.value; render(); });
  const sort = document.querySelector('#sort-btn');
  if (sort) sort.addEventListener('click', () => { state.sort = state.sort === 'recent' ? 'brand' : 'recent'; render(); });
  const reset = document.querySelector('#reset-filters');
  if (reset) reset.addEventListener('click', () => { state.query = ''; state.brand = 'Toutes les marques'; state.kind = 'Tous les appareils'; state.security = 'Tous les niveaux'; render(); });
  document.querySelectorAll('[data-device]').forEach((button) => button.addEventListener('click', () => { state.device = devices.find((device) => device.id === button.dataset.device); localStorage.setItem('updatehub-device', JSON.stringify(state.device)); showToast(`Profil ${state.device.brand} ${state.device.model} sélectionné`); render(); }));
  const detect = document.querySelector('#detect-device');
  if (detect) detect.addEventListener('click', () => showToast('Détection automatique bientôt disponible — choisissez un profil précis pour l’instant.'));
  const theme = document.querySelector('#theme-setting');
  if (theme) theme.addEventListener('change', (event) => { state.settings.theme = event.target.value; persistSettings(); render(); });
  document.querySelectorAll('[data-setting]').forEach((button) => button.addEventListener('click', async () => {
    const key = button.dataset.setting;
    if (key === 'notifications') {
      const enabled = !state.settings.notifications;
      const changed = enabled ? await enablePushNotifications() : await disablePushNotifications();
      if (enabled && !changed) return;
    }
    state.settings[key] = !state.settings[key];
    persistSettings();
    render();
  }));
  const monitorPeriod = document.querySelector('#monitor-period');
  if (monitorPeriod) monitorPeriod.addEventListener('change', (event) => { state.monitorDays = Number(event.target.value); loadMonitorHistory(); });
}

function persistSettings() { localStorage.setItem('updatehub-settings', JSON.stringify(state.settings)); }

function vapidKeyToBytes(value) {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
}

async function enablePushNotifications() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
    showToast('Les notifications push ne sont pas prises en charge par ce navigateur');
    return false;
  }
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    showToast('Permission de notification refusée');
    return false;
  }
  try {
    const keyResponse = await fetch('/api/push/public-key', { headers: { accept: 'application/json' } });
    const configuration = await keyResponse.json();
    if (!keyResponse.ok || !configuration.enabled || !configuration.publicKey) {
      showToast('Notifications push pas encore configurées sur le serveur');
      return false;
    }
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: vapidKeyToBytes(configuration.publicKey) });
    const response = await fetch('/api/push/subscribe', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(subscription.toJSON()) });
    if (!response.ok) throw new Error('Inscription push refusée');
    showToast('Notifications push activées');
    return true;
  } catch {
    showToast('Impossible d’activer les notifications push pour le moment');
    return false;
  }
}

async function disablePushNotifications() {
  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (subscription) {
      await fetch('/api/push/unsubscribe', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ endpoint: subscription.endpoint }) });
      await subscription.unsubscribe();
    }
    showToast('Notifications push désactivées');
  } catch {
    showToast('Impossible de désactiver les notifications push');
  }
}

async function loadLiveFeeds() {
  try {
    const response = await fetch('/api/feeds', { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`API ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload.feeds)) throw new Error('Réponse API invalide');
    payload.feeds.forEach((remote) => {
      const local = officialFeeds.find((feed) => feed.brand.toLowerCase() === remote.brand.toLowerCase());
      if (!local) return;
      local.status = remote.status === 'ok' ? 'En direct' : remote.status === 'stale' ? 'Données en cache' : 'Indisponible';
      const latest = remote.updates?.[0];
      if (latest) {
        local.last = `${latest.version || latest.title}${latest.publishedAt ? ` · ${latest.publishedAt}` : ''}`;
        local.detail = latest.summary || local.detail;
      }
      local.source = remote.source || local.source;
    });
    feedMode = payload.source === 'live' ? 'live' : 'partial';
    render();
  } catch (error) {
    feedMode = 'fallback';
  }
}

async function loadMonitorHistory() {
  if (monitorLoading) return;
  monitorLoading = true;
  try {
    const query = `?days=${state.monitorDays}`;
    const [historyResponse, summaryResponse] = await Promise.all([fetch(`/api/monitor/history${query}`, { headers: { accept: 'application/json' } }), fetch(`/api/monitor/summary${query}`, { headers: { accept: 'application/json' } })]);
    if (!historyResponse.ok || !summaryResponse.ok) throw new Error('Réponse API monitoring invalide');
    const [payload, summary] = await Promise.all([historyResponse.json(), summaryResponse.json()]);
    monitorSnapshots = Array.isArray(payload.history) ? payload.history : [];
    monitorSummary = summary;
    if (state.view === 'monitor') render();
  } catch (error) {
    monitorSnapshots = [];
  } finally {
    monitorLoading = false;
  }
}

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
render();
loadLiveFeeds();
