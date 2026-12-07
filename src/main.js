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
  { id: 'cidea', brand: 'Cidea', model: 'CM10017 Ultra', type: 'Tablette', platform: 'Android', icon: '▣', variant: 'Non renseignée', region: 'Non renseignée', processor: 'Non renseigné', android: 'Non renseigné', build: 'Non renseigné', securityPatch: 'Non renseigné', support: 'À vérifier auprès du fabricant', source: 'https://cidealife.com/products/cm10017-ultra' },
  { id: 'pixel', brand: 'Google', model: 'Pixel 9 Pro', type: 'Téléphone', platform: 'Android', icon: '◈', variant: 'Non renseignée', region: 'Non renseignée', processor: 'Non renseigné', android: 'Non renseigné', build: 'Non renseigné', securityPatch: 'Non renseigné', support: 'À vérifier par variante', source: 'https://support.google.com/pixelphone/' },
  { id: 'ipad', brand: 'Apple', model: 'iPad Pro 11 pouces', type: 'Tablette', platform: 'iPadOS', icon: '▱', variant: 'Génération non renseignée', region: 'Non renseignée', processor: 'Non renseigné', android: 'Sans objet', build: 'Non renseigné', securityPatch: 'Non renseigné', support: 'À vérifier par génération', source: 'https://support.apple.com/' },
  { id: 'galaxy', brand: 'Samsung', model: 'Galaxy Tab S10 Ultra', type: 'Tablette', platform: 'Android', icon: '▤', variant: 'Non renseignée', region: 'Non renseignée', processor: 'Non renseigné', android: 'Non renseigné', build: 'Non renseigné', securityPatch: 'Non renseigné', support: 'À vérifier par variante', source: 'https://security.samsungmobile.com/' }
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
  settings,
  fileInspection: JSON.parse(localStorage.getItem('updatehub-last-file') || 'null'),
  fileHistory: JSON.parse(localStorage.getItem('updatehub-file-history') || '[]'),
  deviceHistory: JSON.parse(localStorage.getItem('updatehub-device-history') || '[]'),
  assistantAnswer: '',
  diagnostic: null,
  systemStatus: { loading: true, health: null, push: null },
  pwaInstallAvailable: false,
  virtualPc: JSON.parse(localStorage.getItem('updatehub-virtual-pc') || 'null') || { powered: false, booting: false, window: 'welcome', notes: '', wallpaper: 'grid', issue: 'boot', solved: false, points: 0, lesson: 'cpu', assistant: '', mountStep: 0, windowX: 8, windowY: 10, windowW: 82, windowH: 0, missions: { start: false, identify: false, diagnose: false, lesson: false }, badges: [], keyboardText: '', mouseX: 50, mouseY: 50, hintLevel: 0, notifications: [], settings: { sound: true, animations: true } }
};

state.virtualPc.missions = { start: false, identify: false, diagnose: false, lesson: false, ...(state.virtualPc.missions || {}) };
state.virtualPc.badges = Array.isArray(state.virtualPc.badges) ? state.virtualPc.badges : [];
state.virtualPc.mountStep = Number.isFinite(state.virtualPc.mountStep) ? state.virtualPc.mountStep : 0;
state.virtualPc.windowX = Number.isFinite(state.virtualPc.windowX) ? state.virtualPc.windowX : 8;
state.virtualPc.windowY = Number.isFinite(state.virtualPc.windowY) ? state.virtualPc.windowY : 10;
state.virtualPc.windowW = Number.isFinite(state.virtualPc.windowW) ? state.virtualPc.windowW : 82;
state.virtualPc.keyboardText = typeof state.virtualPc.keyboardText === 'string' ? state.virtualPc.keyboardText : '';
state.virtualPc.mouseX = Number.isFinite(state.virtualPc.mouseX) ? state.virtualPc.mouseX : 50;
state.virtualPc.mouseY = Number.isFinite(state.virtualPc.mouseY) ? state.virtualPc.mouseY : 50;
state.virtualPc.hintLevel = Number.isFinite(state.virtualPc.hintLevel) ? state.virtualPc.hintLevel : 0;
state.virtualPc.notifications = Array.isArray(state.virtualPc.notifications) ? state.virtualPc.notifications : [];
state.virtualPc.settings = { sound: true, animations: true, ...(state.virtualPc.settings || {}) };

const app = document.querySelector('#app');
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  state.pwaInstallAvailable = true;
  if (state.view === 'downloads') render();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  state.pwaInstallAvailable = false;
  showToast('UpdateHub est installé sur cet appareil');
});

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
          <div class="brand-mark" aria-label="Logo UpdateHub" role="img"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5.5 31.2 12v13L20 31.5 8.8 25V12L20 5.5Z"/><path d="m14 9 12 22M26 9 14 31M9 18.5h22"/></svg></div>
          <div><div class="brand-name">UpdateHub</div><div class="brand-caption">OFFICIAL TRACKER</div></div>
        </div>
        <div class="sidebar-label">ESPACE DE TRAVAIL</div>
        <nav class="nav-stack">
          ${navItem('home', '⌂', 'Vue d’ensemble')}
          ${navItem('catalogue', '◫', 'Catalogue')}
          ${navItem('device', '▣', 'Passeport appareil')}
          ${navItem('diagnostic', '⌁', 'Diagnostic')}
          ${navItem('files', '□', 'Inspecteur de fichiers')}
          ${navItem('compatibility', '◇', 'Compatibilité')}
          ${navItem('radar', '◌', 'Update Radar')}
          ${navItem('virtual-pc', '▣', 'PC virtuel')}
          ${navItem('assistant', 'AI', 'Assistant')}
          ${navItem('monitor', '◌', 'Surveillance')}
        </nav>
        <div class="sidebar-label lower-label">SYSTÈME</div>
        <nav class="nav-stack">
          ${navItem('security', '⚿', 'Sécurité')}
          ${navItem('downloads', '↓', 'Télécharger')}
          ${navItem('admin', '▤', 'État technique')}
          ${navItem('help', '?', 'Aide')}
          ${navItem('settings', '⚙', 'Paramètres')}
        </nav>
        <div class="sidebar-footer">
          <div class="connection-dot"><i></i> Sources officielles uniquement</div>
          <div class="version-note">Version 0.1 · aperçu sécurisé</div>
        </div>
      </aside>
      <main class="main-content">
        <header class="topbar">
          <div class="mobile-brand"><div class="brand-mark" aria-label="Logo UpdateHub" role="img"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5.5 31.2 12v13L20 31.5 8.8 25V12L20 5.5Z"/><path d="m14 9 12 22M26 9 14 31M9 18.5h22"/></svg></div><strong>UpdateHub</strong></div>
          <div class="topbar-status"><span class="live-dot"></span> ${feedMode === 'live' ? 'Flux serveur actualisés' : 'Catalogue local'} <strong>${feedMode === 'live' ? 'maintenant' : 'repli sécurisé'}</strong></div>
          <label class="global-search"><span>⌕</span><input id="global-search" type="search" value="${esc(state.query)}" placeholder="Rechercher un appareil…" aria-label="Recherche globale" /></label>
          <button class="device-pill" data-view="device"><span class="device-pill-icon">${state.device.icon}</span><span><small>APPAREIL SÉLECTIONNÉ</small>${esc(state.device.brand)} ${esc(state.device.model)}</span><b>⌄</b></button>
        </header>
        <div class="page-wrap">${content}</div>
        <nav class="bottom-nav">${navItem('home', '⌂', 'Accueil')}${navItem('catalogue', '◫', 'Catalogue')}${navItem('monitor', '◌', 'Surveillance')}${navItem('device', '▣', 'Appareil')}${navItem('settings', '⚙', 'Réglages')}</nav>
      </main>
      <div id="modal-root"></div>
      <div id="toast-root" aria-live="polite"></div>
      <button class="floating-ai" data-view="virtual-pc" aria-label="Ouvrir l’assistant IA">ASSISTANT IA</button>
      ${state.virtualPc.notifications.length ? `<aside class="vpc-notifications" aria-live="polite">${state.virtualPc.notifications.slice(-3).map((note) => `<div><strong>${esc(note.title)}</strong><span>${esc(note.body)}</span></div>`).join('')}</aside>` : ''}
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
  return devicePassportView();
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

function valueOrUnknown(value) { return value && value !== 'Non renseigné' ? esc(value) : '<span class="unknown-value">Non renseigné</span>'; }

function devicePassportView() {
  const device = state.device;
  const compatible = updates.filter(isCompatible);
  const history = state.deviceHistory.slice(-5).reverse();
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH DEVICE PASSPORT</div><h1>Passeport appareil</h1><p>Un profil local et modifiable. Les informations non fournies par l’utilisateur restent explicitement non renseignées.</p></div><span class="safe-chip"><span>✓</span> Lecture seule</span></section>
    <section class="device-layout passport-layout"><div class="device-panel"><div class="panel-top"><span class="panel-label">PROFIL ACTIF</span><span class="status-live"><i></i> Stocké localement</span></div><div class="device-hero"><div class="big-device-icon">${device.icon || '▣'}</div><div><div class="device-brand">${esc(device.brand || 'Marque non renseignée')}</div><h2>${esc(device.model || 'Modèle non renseigné')}</h2><p>${esc(device.type || 'Type non renseigné')} · ${esc(device.platform || 'Plateforme non renseignée')}</p></div></div><div class="passport-grid"><div><small>VARIANTE</small><strong>${valueOrUnknown(device.variant)}</strong></div><div><small>RÉGION</small><strong>${valueOrUnknown(device.region)}</strong></div><div><small>PROCESSEUR</small><strong>${valueOrUnknown(device.processor)}</strong></div><div><small>ANDROID / OS</small><strong>${valueOrUnknown(device.android)}</strong></div><div><small>BUILD</small><strong>${valueOrUnknown(device.build)}</strong></div><div><small>CORRECTIF</small><strong>${valueOrUnknown(device.securityPatch)}</strong></div></div><div class="device-check"><div class="check-icon">i</div><div><strong>Support : ${esc(device.support || 'À vérifier')}</strong><p>La compatibilité exacte dépend de la variante, de la région et de la preuve fournie par le fabricant.</p></div></div></div><form class="device-picker" id="device-profile-form"><div class="panel-label">SAISIE MANUELLE DU PROFIL</div><label class="field-label">Marque<input name="brand" value="${esc(device.brand || '')}" required /></label><label class="field-label">Modèle exact<input name="model" value="${esc(device.model || '')}" required /></label><label class="field-label">Numéro de variante<input name="variant" value="${esc(device.variant || '')}" placeholder="Ex. SM-S918B" /></label><label class="field-label">Région / CSC<input name="region" value="${esc(device.region || '')}" placeholder="Ex. EUX, XEF…" /></label><label class="field-label">Version Android / OS<input name="android" value="${esc(device.android || '')}" /></label><label class="field-label">Numéro de build<input name="build" value="${esc(device.build || '')}" /></label><label class="field-label">Correctif de sécurité<input name="securityPatch" value="${esc(device.securityPatch || '')}" /></label><button class="primary-btn full" type="submit">Enregistrer le passeport</button><button class="ghost-btn full" type="button" id="detect-device">Lire les informations disponibles du navigateur</button></form></section>
    <section class="section-heading device-results-heading"><div><div class="eyebrow small">PHONE TIMELINE</div><h2>Historique connu</h2></div><span class="result-count">${compatible.length} fiche${compatible.length > 1 ? 's' : ''} exacte${compatible.length > 1 ? 's' : ''}</span></section><section class="timeline-list">${compatible.length ? compatible.map((item) => `<article class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(item.version)}</strong><small>${esc(item.brand)} · ${formatDate(item.date)}</small><p>${esc(item.sourceName)} — ${esc(item.summary)}</p></div></article>`).join('') : '<div class="empty-state"><span>◌</span><h3>Historique non vérifié</h3><p>Complétez la variante et la région, puis consultez la source officielle. Aucun résultat exact n’est inventé.</p></div>'}</section>${history.length ? `<section class="analysis-history"><div class="section-heading"><div><div class="eyebrow small">HISTORIQUE LOCAL</div><h2>Profils consultés</h2></div></div>${history.map((entry) => `<div class="history-row"><span class="history-status ok"><i></i>Profil</span><time>${formatDateTime(entry.at)}</time><span class="history-event">${esc(entry.brand)} ${esc(entry.model)}</span><span class="history-failures">${esc(entry.variant || 'variante non renseignée')}</span></div>`).join('')}</section>` : ''}`;
}

function diagnosticView() {
  const diagnostic = state.diagnostic;
  const rows = diagnostic ? Object.entries(diagnostic).map(([label, value]) => `<div class="diagnostic-row"><span>${esc(label)}</span><strong>${esc(String(value))}</strong></div>`).join('') : '<div class="empty-state"><span>⌁</span><h3>Analyse non lancée</h3><p>Le navigateur ne peut pas lire les partitions système. L’analyse ci-dessous se limite aux informations autorisées par votre appareil.</p></div>';
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH SYSTEM HEALTH</div><h1>Diagnostic</h1><p>Analyse non destructive de l’environnement navigateur, du profil local et des capacités PWA.</p></div><span class="safe-chip"><span>✓</span> Aucune écriture système</span></section><section class="diagnostic-grid"><article class="settings-card"><div class="setting-group-title">ÉTAPES D’ANALYSE</div><ol class="diagnostic-steps"><li class="done">Profil UpdateHub chargé</li><li class="done">Service worker demandé</li><li class="${diagnostic ? 'done' : ''}">Capacités du navigateur mesurées</li><li>Compatibilité fabricant à confirmer par source</li></ol><button class="primary-btn full" id="run-diagnostic">Lancer l’analyse locale</button></article><article class="settings-card"><div class="setting-group-title">RÉSULTAT STRUCTURÉ</div><div class="diagnostic-results">${rows}</div></article></section><div class="security-note"><span class="shield">!</span><div><strong>Limite importante</strong><p>Une PWA ne peut pas lire de façon fiable le numéro de build Android, la variante matérielle ou l’espace système sans API native et consentement adapté. Saisissez ces valeurs dans le passeport appareil si vous les connaissez.</p></div></div>`;
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return '—';
  if (bytes < 1024) return `${bytes} o`;
  const units = ['Ko', 'Mo', 'Go', 'To'];
  let value = bytes / 1024;
  let unit = units[0];
  for (let index = 1; value >= 1024 && index < units.length; index += 1) { value /= 1024; unit = units[index]; }
  return `${value.toFixed(value >= 10 ? 1 : 2)} ${unit}`;
}

function detectFileKind(file) {
  const name = file.name.toLowerCase();
  if (/\.zip$|\.7z$|\.rar$|\.tar$/.test(name)) return 'Archive — le contenu n’est pas inspecté automatiquement';
  if (/\.apk$/.test(name)) return 'APK Android — signature et compatibilité non vérifiées';
  if (/\.img$|\.bin$|\.iso$|\.payload$|\.tar\.md5$/.test(name)) return 'Fichier système potentiel — installation désactivée';
  if (/\.pdf$/.test(name)) return 'Document PDF';
  return file.type || 'Type inconnu';
}

async function inspectFile(file) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  const hash = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  const result = { name: file.name, size: file.size, type: detectFileKind(file), mime: file.type || 'non fourni', sha256: hash, modified: file.lastModified ? new Date(file.lastModified).toISOString() : null, inspectedAt: new Date().toISOString(), provenance: 'Non déterminable depuis le navigateur', compatibility: 'Non vérifiée', warning: 'Aucune installation ni certification de sécurité ne sera effectuée par UpdateHub.' };
  state.fileInspection = result;
  state.fileHistory = [result, ...state.fileHistory.filter((entry) => entry.sha256 !== hash)].slice(0, 10);
  localStorage.setItem('updatehub-last-file', JSON.stringify(result));
  localStorage.setItem('updatehub-file-history', JSON.stringify(state.fileHistory));
  render();
}

function fileInspectorView() {
  const file = state.fileInspection;
  const result = file ? `<div class="file-result"><div class="file-result-head"><span class="file-icon">□</span><div><strong>${esc(file.name)}</strong><small>${esc(file.type)}</small></div></div><div class="diagnostic-row"><span>Taille</span><strong>${formatBytes(file.size)}</strong></div><div class="diagnostic-row"><span>MIME déclaré</span><strong>${esc(file.mime)}</strong></div><div class="diagnostic-row hash-row"><span>SHA-256</span><code>${esc(file.sha256)}</code></div><div class="diagnostic-row"><span>Provenance</span><strong class="warning-text">${esc(file.provenance)}</strong></div><div class="diagnostic-row"><span>Compatibilité</span><strong class="warning-text">${esc(file.compatibility)}</strong></div><div class="detail-warning"><span>!</span><p>${esc(file.warning)}</p></div></div>` : '<div class="empty-state"><span>□</span><h3>Aucun fichier analysé</h3><p>Sélectionnez un fichier local. Il ne sera pas envoyé au serveur : le hash est calculé dans votre navigateur.</p></div>';
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH FILE INSPECTOR</div><h1>Inspecteur de fichiers</h1><p>Analyse locale du nom, du type, de la taille et de l’empreinte cryptographique. Aucun fichier n’est téléversé.</p></div><span class="safe-chip"><span>✓</span> Local uniquement</span></section><section class="file-inspector-grid"><article class="settings-card file-drop-card"><div class="file-drop-icon">⌁</div><h2>Sélectionner un fichier</h2><p>Firmware, archive, APK ou document. La provenance et la compatibilité restent à vérifier séparément.</p><label class="primary-btn file-input-label">Choisir un fichier<input id="file-input" type="file" /></label><button class="ghost-btn full" type="button" id="clear-file">Effacer le résultat</button></article><article class="settings-card"><div class="setting-group-title">RÉSULTAT DE VÉRIFICATION</div>${result}</article></section><section class="analysis-history"><div class="section-heading"><div><div class="eyebrow small">HISTORIQUE LOCAL</div><h2>Fichiers déjà contrôlés</h2></div><span class="result-count">${state.fileHistory.length}</span></div>${state.fileHistory.length ? state.fileHistory.map((entry) => `<div class="history-row"><span class="history-status ok"><i></i>SHA-256</span><time>${formatDateTime(entry.inspectedAt)}</time><span class="history-event">${esc(entry.name)}</span><span class="history-failures">${formatBytes(entry.size)}</span></div>`).join('') : '<div class="empty-state"><p>Votre historique local est vide.</p></div>'}</section>`;
}

function compatibilityStatus(item) {
  if (item.brand !== state.device.brand || item.model !== state.device.model) return { label: 'Non vérifiée', className: 'unknown', detail: 'La fiche ne correspond pas exactement au modèle sélectionné.' };
  if (!state.device.variant || state.device.variant === 'Non renseignée' || !state.device.region || state.device.region === 'Non renseignée') return { label: 'Compatibilité partielle', className: 'partial', detail: 'Marque et modèle correspondent, mais la variante ou la région n’est pas renseignée.' };
  return { label: 'Correspondance de catalogue', className: 'confirmed', detail: 'La marque et le modèle correspondent à la fiche officielle ; la variante doit encore être contrôlée sur la source.' };
}

function compatibilityView() {
  const candidates = updates.filter((item) => item.brand === state.device.brand);
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH COMPATIBILITY ENGINE</div><h1>Compatibilité</h1><p>Comparaison prudente entre votre passeport local et les fiches disponibles. Une absence de preuve n’est jamais transformée en compatibilité.</p></div><span class="sync-chip">Profil : ${esc(state.device.brand)} ${esc(state.device.model)}</span></section><div class="compatibility-banner"><strong>Règle de décision</strong><span>Modèle exact requis · variante et région recommandées · source officielle obligatoire</span></div><section class="compatibility-list">${candidates.length ? candidates.map((item) => { const result = compatibilityStatus(item); return `<article class="compatibility-card"><div class="card-brand-logo brand-${item.brand.toLowerCase()}">${item.brand.slice(0, 1)}</div><div class="update-main"><div class="update-kicker"><span>${esc(item.brand)}</span><i>•</i><span>${esc(item.model)}</span></div><h3>${esc(item.version)}</h3><p>${esc(result.detail)}</p><small>Preuve : ${esc(item.sourceName)} · publication ${formatDate(item.date)}</small></div><span class="compatibility-badge ${result.className}">${result.label}</span></article>`; }).join('') : '<div class="empty-state"><span>⌁</span><h3>Aucune fiche correspondante</h3><p>La base locale ne contient pas de preuve pour ce modèle. Consultez le fabricant.</p></div>'}</section>`;
}

function radarView() {
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH UPDATE RADAR</div><h1>Radar des publications</h1><p>Suivi des connecteurs et des publications connues. Les données serveur sont distinguées du catalogue local.</p></div><span class="sync-chip"><span class="live-dot"></span> ${feedMode === 'live' ? 'Flux live' : 'Repli contrôlé'}</span></section>${feedSection('SOURCES CONTRÔLÉES', 'Publications officielles')}<section class="timeline-list">${filteredUpdates().map((item) => `<article class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(item.version)}</strong><small>${esc(item.brand)} · ${formatDate(item.date)} · ${esc(item.sourceName)}</small><p>${esc(item.summary)}</p><a href="${esc(item.source)}" target="_blank" rel="noopener noreferrer" class="text-btn">Ouvrir la source ↗</a></div></article>`).join('')}</section>`;
}

function securityView() {
  const health = state.systemStatus.health;
  const push = state.systemStatus.push;
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH SECURITY CENTER</div><h1>Sécurité et santé</h1><p>État mesuré de la plateforme publique et rappel des protections réellement disponibles.</p></div><span class="safe-chip"><span>✓</span> Lecture seule</span></section><section class="security-grid"><article class="settings-card"><div class="setting-group-title">ÉTAT DU SERVEUR</div><div class="status-line"><span class="status-indicator ${health?.status === 'ok' ? 'ok' : 'unknown'}"></span><strong>${health?.status === 'ok' ? 'API opérationnelle' : 'État non confirmé'}</strong></div><div class="diagnostic-row"><span>Service</span><strong>${esc(health?.service || 'Non mesuré')}</strong></div><div class="diagnostic-row"><span>Connecteurs prioritaires</span><strong>${health?.connectors?.length || 0}</strong></div><div class="diagnostic-row"><span>Vérification</span><strong>${health ? 'Réponse API reçue' : 'En attente'}</strong></div></article><article class="settings-card"><div class="setting-group-title">NOTIFICATIONS</div><div class="status-line"><span class="status-indicator ${push?.enabled ? 'ok' : 'unknown'}"></span><strong>${push?.enabled ? 'Web Push configuré' : 'Web Push non confirmé'}</strong></div><div class="diagnostic-row"><span>Abonnement local</span><strong>${state.settings.notifications ? 'Activé' : 'Non activé'}</strong></div><div class="diagnostic-row"><span>Clé publique</span><strong>${push?.publicKey ? 'Présente côté serveur' : 'Non disponible'}</strong></div></article></section><div class="security-note"><span class="shield">!</span><div><strong>Ce que le site ne fait jamais</strong><p>Pas d’installation automatique, pas de flashage, pas de contournement des protections, pas de certification d’un fichier sur un seul contrôle.</p></div></div>`;
}

function downloadsView() {
  return `<section class="page-header"><div><div class="eyebrow small">DISTRIBUTION OFFICIELLE</div><h1>Télécharger UpdateHub</h1><p>Cette page ne présente que les modes de distribution réellement disponibles.</p></div><span class="safe-chip"><span>✓</span> Sources contrôlées</span></section><section class="download-grid"><article class="settings-card download-card"><div class="download-icon">WEB</div><h2>PWA installable</h2><p>Version web actuelle, installable depuis Chrome ou Safari selon l’appareil. Service worker et cache hors connexion actifs.</p><strong>Version ${esc(document.querySelector('meta[name="app-version"]')?.content || '0.1.0')}</strong>${state.pwaInstallAvailable ? '<button class="primary-btn full" id="install-pwa">Installer maintenant</button>' : '<p class="download-note">Utilisez le menu du navigateur : « Installer l’application » ou « Ajouter à l’écran d’accueil ».</p>'}</article><article class="settings-card download-card unavailable"><div class="download-icon">APK</div><h2>Application Android native</h2><p>Aucun APK officiel signé et vérifié n’est actuellement publié dans ce projet.</p><span class="result-count">Non disponible — aucun faux téléchargement</span></article><article class="settings-card download-card unavailable"><div class="download-icon">iOS</div><h2>Application iPhone native</h2><p>Aucune application App Store officielle n’est actuellement publiée. Sur iPhone, utilisez l’installation PWA depuis Safari.</p><span class="result-count">App Store non publié</span></article></section><section class="security-note"><span class="shield">i</span><div><strong>Installation sûre</strong><p>Un APK ne sera ajouté que lorsqu’un artefact signé, son empreinte SHA-256, son éditeur et sa procédure de mise à jour auront été vérifiés.</p></div></section>`;
}

function saveVirtualPc() {
  localStorage.setItem('updatehub-virtual-pc', JSON.stringify(state.virtualPc));
}

function virtualPcView() {
  const pc = state.virtualPc;
  const bootLabel = pc.booting ? 'Démarrage en cours…' : pc.powered ? 'Système virtuel prêt' : 'PC virtuel arrêté';
  const lessons = { cpu: ['Processeur', 'Le processeur exécute les instructions et coordonne les tâches.'], ram: ['Mémoire vive', 'La RAM conserve temporairement les données des programmes ouverts.'], motherboard: ['Carte mère', 'La carte mère relie le processeur, la mémoire, le stockage et les connecteurs.'], gpu: ['Carte graphique', 'La carte graphique calcule l’image affichée par l’écran.'], cooling: ['Refroidissement', 'Les ventilateurs évacuent la chaleur produite par le processeur et la carte graphique.'], power: ['Alimentation', 'L’alimentation fournit une énergie simulée et stable aux composants.'], connectors: ['Connecteurs', 'Les ports relient les périphériques au PC. Dans ce laboratoire, toutes les manipulations sont simulées.'] };
  const lesson = lessons[pc.lesson] || lessons.cpu;
  const windowStyle = `left:${pc.windowX}%;top:${pc.windowY}%;width:${pc.windowW}%;${pc.windowH ? `height:${pc.windowH}%;` : ''}`;
  const windowBar = '<div class="virtual-window-bar" data-vpc-drag="true"><strong>Fenêtre simulée</strong><button data-vpc-window="close">×</button></div>';
  const windows = pc.powered ? `<div class="virtual-window ${pc.window === 'welcome' ? 'is-active' : ''}" style="${windowStyle}"><div class="virtual-window-bar" data-vpc-drag="true"><strong>Centre de contrôle</strong><button data-vpc-window="close">×</button></div><h3>Bienvenue dans le PC virtuel</h3><p>Explorez les composants, ouvrez le bloc-notes et lancez un diagnostic fictif. Rien n’accède à votre appareil réel.</p><div class="vpc-stat-grid"><span><b>CPU</b><em>42 °C</em></span><span><b>RAM</b><em>5,8 / 16 Go</em></span><span><b>SSD</b><em>68 % libre</em></span></div><span class="window-resize" data-vpc-resize="true"></span></div>${pc.window === 'notepad' ? `<div class="virtual-window is-active" style="${windowStyle}"><div class="virtual-window-bar" data-vpc-drag="true"><strong>Bloc-notes</strong><button data-vpc-window="close">×</button></div><textarea id="vpc-notes" placeholder="Écrivez dans le bloc-notes virtuel…">${esc(pc.notes)}</textarea><span class="window-resize" data-vpc-resize="true"></span></div>` : ''}${pc.window === 'files' ? `<div class="virtual-window is-active" style="${windowStyle}"><div class="virtual-window-bar" data-vpc-drag="true"><strong>Explorateur simulé</strong><button data-vpc-window="close">×</button></div><div class="fake-file">▰ Documents <small>3 éléments</small></div><div class="fake-file">▰ Cours informatique <small>6 leçons</small></div><div class="fake-file">▰ Diagnostic.log <small>simulation</small></div><span class="window-resize" data-vpc-resize="true"></span></div>` : ''}${pc.window === 'settings' ? `<div class="virtual-window is-active" style="${windowStyle}"><div class="virtual-window-bar" data-vpc-drag="true"><strong>Paramètres simulés</strong><button data-vpc-window="close">×</button></div><label class="setting-row"><span><strong>Animations</strong><small>Ventilateurs et voyants</small></span><button class="toggle ${pc.settings.animations ? 'on' : ''}" data-vpc-setting="animations"><i></i></button></label><label class="setting-row"><span><strong>Notifications</strong><small>Messages du laboratoire</small></span><button class="toggle ${pc.settings.sound ? 'on' : ''}" data-vpc-setting="sound"><i></i></button></label><span class="window-resize" data-vpc-resize="true"></span></div>` : ''}` : `<div class="virtual-off"><div class="power-symbol">⏻</div><h2>${pc.booting ? 'Initialisation des composants…' : 'Appuyez sur le bouton pour démarrer'}</h2><p>${pc.booting ? 'Ventilateurs, voyants et écran de démarrage sont simulés.' : 'Cette expérience reste entièrement virtuelle et sans accès au système réel.'}</p></div>`;
  return `<section class="page-header"><div><div class="eyebrow small">UPDATEHUB VIRTUAL LAB</div><h1>PC virtuel interactif</h1><p>Un ordinateur pédagogique simulé pour apprendre, diagnostiquer et explorer sans modifier l’appareil réel.</p></div><span class="safe-chip"><span>✓</span> Simulation sans risque</span></section>
    <section class="virtual-pc-layout"><article class="virtual-monitor wallpaper-${pc.wallpaper}"><div class="monitor-led ${pc.powered ? 'on' : ''} ${pc.settings.animations ? 'animated' : ''}"></div><div class="virtual-screen ${pc.powered ? 'powered' : ''}" id="vpc-screen">${windows}<span class="virtual-mouse" style="left:${pc.mouseX}%;top:${pc.mouseY}%">⌁</span></div><div class="taskbar">${pc.powered ? '<button data-vpc-window="welcome">Accueil</button><button data-vpc-window="files">Fichiers</button><button data-vpc-window="notepad">Bloc-notes</button><button data-vpc-window="settings">Paramètres</button><span>CPU 42 °C · RAM 36 %</span>' : '<span>Écran hors tension</span>'}</div></article><aside class="virtual-controls settings-card"><div class="setting-group-title">CONSOLE DE SIMULATION</div><button class="primary-btn full" id="vpc-power">${pc.powered ? 'Éteindre le PC virtuel' : 'Démarrer le PC virtuel'}</button><div class="vpc-control-row"><button class="ghost-btn" data-vpc-window="files" ${pc.powered ? '' : 'disabled'}>Explorateur</button><button class="ghost-btn" data-vpc-window="notepad" ${pc.powered ? '' : 'disabled'}>Bloc-notes</button></div><label class="field-label">Fond d’écran<select id="vpc-wallpaper"><option value="grid" ${pc.wallpaper === 'grid' ? 'selected' : ''}>Grille technique</option><option value="aurora" ${pc.wallpaper === 'aurora' ? 'selected' : ''}>Aurore</option><option value="terminal" ${pc.wallpaper === 'terminal' ? 'selected' : ''}>Terminal</option></select></label><div class="virtual-status"><span class="status-indicator ${pc.powered ? 'ok' : 'unknown'}"></span><strong>${bootLabel}</strong><small>Température et composants : valeurs simulées, non mesurées.</small></div></aside></section>
    <section class="vpc-inputs"><article class="settings-card"><div class="setting-group-title">CLAVIER VIRTUEL</div><input id="vpc-keyboard-input" class="vpc-keyboard-input" value="${esc(pc.keyboardText)}" placeholder="Cliquez sur les touches…" readonly /><div class="virtual-keyboard">${['A','Z','E','R','T','Y','U','I','O','P','Q','S','D','F','G','H','J','K','L','M','⌫','Espace'].map((key) => `<button data-vpc-key="${key}">${key}</button>`).join('')}</div></article><article class="settings-card"><div class="setting-group-title">SOURIS VIRTUELLE</div><p class="vpc-input-help">Cliquez dans l’écran pour déplacer le pointeur simulé.</p><div class="mouse-pad" id="vpc-mouse-pad"><span class="mouse-pointer">⌁</span></div></article></section>
    <section class="virtual-modules"><article class="settings-card"><div class="setting-group-title">MODE APPRENTISSAGE</div><h2>${lesson[0]}</h2><p>${lesson[1]}</p><div class="lesson-buttons">${Object.entries(lessons).map(([key, value]) => `<button class="${pc.lesson === key ? 'selected' : ''}" data-vpc-lesson="${key}">${value[0]}</button>`).join('')}</div></article><article class="settings-card"><div class="setting-group-title">MODE DIAGNOSTIC</div><h2>${pc.solved ? 'Diagnostic réussi' : 'Panne fictive : ' + ({ boot: 'démarrage', temperature: 'température', memory: 'mémoire', network: 'connexion' }[pc.issue] || 'démarrage')}</h2><p>${pc.solved ? 'Le simulateur confirme la résolution. Vous pouvez recommencer avec une autre panne.' : 'Le simulateur attend une action pédagogique. L’assistant peut donner un indice, mais seul le simulateur valide la résolution.'}</p><div class="lesson-buttons"><button data-vpc-issue="boot">Démarrage</button><button data-vpc-issue="temperature">Température</button><button data-vpc-issue="memory">Mémoire</button><button data-vpc-issue="network">Connexion</button></div><div class="hint-box">${pc.hintLevel ? `<strong>Indice ${pc.hintLevel}/3 :</strong> ${esc({ boot: 'Vérifiez d’abord l’alimentation simulée.', temperature: 'Observez le ventilateur et la température affichée.', memory: 'Fermez une fenêtre pour libérer la mémoire simulée.', network: 'Contrôlez le connecteur réseau virtuel.' }[pc.issue])}` : 'Demandez un indice progressif si vous êtes bloqué.'}<button class="text-btn" id="vpc-hint">${pc.hintLevel >= 3 ? 'Indice maximal atteint' : 'Demander un indice'}</button></div><button class="ghost-btn full" id="vpc-solve">${pc.solved ? 'Recommencer le diagnostic' : 'Simuler la résolution'}</button></article></section>
    <section class="virtual-missions"><article class="settings-card"><div class="setting-group-title">DÉFIS ET PROGRESSION</div><div class="progress-head"><strong>Niveau ${Math.max(1, Math.floor(pc.points / 50) + 1)}</strong><span>${pc.points} points</span></div><div class="progress-track"><i style="width:${Math.min(100, (pc.points % 50) * 2)}%"></i></div><div class="mission-list"><label class="${pc.missions.start ? 'done' : ''}"><input type="checkbox" disabled ${pc.missions.start ? 'checked' : ''}> Démarrer correctement le PC</label><label class="${pc.missions.identify ? 'done' : ''}"><input type="checkbox" disabled ${pc.missions.identify ? 'checked' : ''}> Identifier un composant</label><label class="${pc.missions.diagnose ? 'done' : ''}"><input type="checkbox" disabled ${pc.missions.diagnose ? 'checked' : ''}> Réussir un diagnostic</label><label class="${pc.missions.lesson ? 'done' : ''}"><input type="checkbox" disabled ${pc.missions.lesson ? 'checked' : ''}> Terminer une leçon</label></div><div class="badge-list">${pc.badges.length ? pc.badges.map((badge) => `<span>★ ${esc(badge)}</span>`).join('') : '<small>Aucun badge obtenu pour le moment.</small>'}</div></article><article class="settings-card"><div class="setting-group-title">MODE MONTAGE VIRTUEL</div><h2>Explorer l’intérieur</h2><p>Étape ${pc.mountStep + 1}/4 — ${['Ouvrir le boîtier', 'Repérer la carte mère', 'Installer la mémoire', 'Vérifier le refroidissement'][pc.mountStep]}</p><div class="virtual-case"><span class="part part-board ${pc.mountStep >= 1 ? 'lit' : ''}">Carte mère</span><span class="part part-cpu ${pc.mountStep >= 2 ? 'lit' : ''}">CPU</span><span class="part part-ram ${pc.mountStep >= 2 ? 'lit' : ''}">RAM</span><span class="part part-fan ${pc.mountStep >= 3 ? 'lit spinning' : ''}">Ventilateur</span></div><button class="ghost-btn full" id="vpc-mount-next">${pc.mountStep >= 3 ? 'Recommencer le montage' : 'Étape suivante'}</button></article></section>
    <section class="virtual-assistant-card settings-card"><div><div class="setting-group-title">ASSISTANT TECHNICIEN IA</div><h2>Un guide pour comprendre ce que vous voyez</h2><p>${esc(pc.assistant || 'Le mode hors ligne répond immédiatement. Si OPENAI_API_KEY est configurée côté serveur, une réponse IA distante peut être demandée sans exposer la clé.')}</p></div><div class="lesson-buttons"><button data-vpc-ask="Explique-moi ce que je vois.">Explique-moi ce que je vois</button><button data-vpc-ask="Aide-moi à démarrer le PC.">Aide-moi à démarrer</button><button data-vpc-ask="Explique-moi les composants.">Explique les composants</button></div></section>`;
}

function virtualPcOfflineAnswer(question) {
  const text = question.toLowerCase();
  if (text.includes('démarrer')) return 'Appuyez sur Démarrer le PC virtuel. Le démarrage, les ventilateurs, les voyants et l’écran sont simulés uniquement.';
  if (text.includes('composant')) return 'Le processeur exécute les instructions, la RAM garde les données temporaires, le stockage conserve les fichiers et le refroidissement évacue la chaleur.';
  return `Vous voyez le ${state.virtualPc.powered ? 'bureau virtuel allumé' : 'PC virtuel arrêté'}. Ouvrez une fenêtre depuis la barre des tâches, puis choisissez une leçon ou un diagnostic fictif.`;
}

function assistantResponse(question) {
  const text = question.toLowerCase();
  if (text.includes('fichier') || text.includes('apk') || text.includes('firmware')) return 'Utilisez Inspecteur de fichiers pour calculer le SHA-256 localement. UpdateHub ne certifie pas automatiquement la provenance, ne télécharge pas le fichier et ne l’installe jamais.';
  if (text.includes('compatible') || text.includes('compatibilité')) return `Pour ${state.device.brand} ${state.device.model}, la compatibilité reste non vérifiée tant que la variante et la région ne sont pas comparées à la source fabricant.`;
  if (text.includes('mise à jour') || text.includes('update')) return 'Consultez le Radar ou le Catalogue. Chaque fiche doit renvoyer vers une source officielle ; les projets communautaires ne sont pas mélangés aux publications fabricants.';
  if (text.includes('samsung') || text.includes('android')) return 'Saisissez le modèle exact, la variante et la région dans le Passeport appareil. Un navigateur ne peut pas lire de manière fiable toutes les informations système Android.';
  return 'Je peux vous guider sur le passeport appareil, le diagnostic navigateur, l’inspection SHA-256, la compatibilité et les sources officielles. Les réponses restent limitées aux informations vérifiées présentes dans UpdateHub.';
}

function assistantView() {
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH AI — MODE SÛR</div><h1>Assistant technique</h1><p>Assistant local de guidage. Il ne prétend pas être connecté à une base IA distante et n’invente ni fichier ni compatibilité.</p></div><span class="safe-chip"><span>✓</span> Réponses prudentes</span></section><section class="assistant-layout"><article class="settings-card"><div class="setting-group-title">QUESTION</div><label class="field-label">Décrivez votre problème<textarea id="assistant-question" rows="6" placeholder="Ex. Comment vérifier un fichier pour mon modèle ?"></textarea></label><button class="primary-btn full" id="ask-assistant">Analyser la demande</button></article><article class="settings-card assistant-answer"><div class="setting-group-title">RÉPONSE</div>${state.assistantAnswer ? `<p>${esc(state.assistantAnswer)}</p>` : '<div class="empty-state"><span>AI</span><h3>En attente d’une question</h3><p>La réponse sera générée à partir des règles de sécurité et des données disponibles localement.</p></div>'}</article></section><div class="security-note"><span class="shield">!</span><div><strong>Pas d’action risquée</strong><p>L’assistant ne peut pas flasher, effacer, contourner une protection ou confirmer une compatibilité sans preuve.</p></div></div>`;
}

function helpView() {
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH SUPPORT</div><h1>Aide et limites</h1><p>Guides courts pour utiliser UpdateHub sans confondre catalogue, analyse et installation système.</p></div></section><section class="help-grid"><article class="settings-card"><div class="setting-group-title">AVANT UNE MISE À JOUR</div><h2>Préparer l’appareil</h2><p>Vérifiez le modèle exact, la variante, la région, la source du fabricant et sauvegardez vos données. Ne supprimez aucun composant système.</p></article><article class="settings-card"><div class="setting-group-title">FICHIER LOCAL</div><h2>Vérifier sans installer</h2><p>Inspecteur de fichiers calcule l’empreinte SHA-256 dans le navigateur. Cela ne remplace pas une signature officielle ni une vérification de compatibilité.</p></article><article class="settings-card"><div class="setting-group-title">APPLICATIONS NATIVES</div><h2>Ce qui nécessite un autre outil</h2><p>Lecture complète Android, USB, récupération et flashage nécessitent une application native ou un logiciel ordinateur officiellement documenté.</p></article><article class="settings-card"><div class="setting-group-title">DONNÉES</div><h2>Ce qui reste à intégrer</h2><p>Comptes, communauté, modération, base durable et administration nécessitent une base de données, une authentification et des rôles. Ils ne sont pas simulés ici.</p></article></section>`;
}

function adminView() {
  const health = state.systemStatus.health;
  return `<section class="page-header"><div><div class="eyebrow small">ZENITH ADMIN INTELLIGENCE</div><h1>État technique</h1><p>Vue publique en lecture seule. Les commandes d’administration restent masquées car aucune authentification ni autorisation n’est encore configurée.</p></div><span class="sync-chip">Accès lecture seule</span></section><section class="metrics-row"><div class="metric-card"><div class="metric-label">API</div><div class="metric-value">${health?.status === 'ok' ? 'OK' : '—'}</div><div class="metric-meta muted">/api/health</div></div><div class="metric-card"><div class="metric-label">CONNECTEURS</div><div class="metric-value">${health?.connectors?.length || '—'}</div><div class="metric-meta muted">Prioritaires déclarés</div></div><div class="metric-card"><div class="metric-label">MONITORING</div><div class="metric-value">${monitorSnapshots.length || '—'}</div><div class="metric-meta muted">Snapshots disponibles</div></div></section><div class="security-note"><span class="shield">i</span><div><strong>Administration non activée</strong><p>La gestion des utilisateurs, contenus, fichiers signalés, sauvegardes et incidents sera ajoutée avec une base de données et une authentification à rôles. Aucun bouton d’administration fictif n’est affiché.</p></div></div>`;
}

function render() {
  document.documentElement.dataset.theme = state.settings.theme;
  const content = state.view === 'catalogue' ? catalogueView() : state.view === 'monitor' ? monitoringView() : state.view === 'device' ? deviceView() : state.view === 'diagnostic' ? diagnosticView() : state.view === 'files' ? fileInspectorView() : state.view === 'compatibility' ? compatibilityView() : state.view === 'radar' ? radarView() : state.view === 'virtual-pc' ? virtualPcView() : state.view === 'security' ? securityView() : state.view === 'downloads' ? downloadsView() : state.view === 'assistant' ? assistantView() : state.view === 'admin' ? adminView() : state.view === 'help' ? helpView() : state.view === 'settings' ? settingsView() : homeView();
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
  const globalSearch = document.querySelector('#global-search');
  if (globalSearch) globalSearch.addEventListener('change', (event) => { state.query = event.target.value; state.view = 'catalogue'; render(); });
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
  document.querySelectorAll('[data-device]').forEach((button) => button.addEventListener('click', () => { state.device = devices.find((device) => device.id === button.dataset.device); localStorage.setItem('updatehub-device', JSON.stringify(state.device)); state.deviceHistory = [{ at: new Date().toISOString(), brand: state.device.brand, model: state.device.model, variant: state.device.variant }, ...state.deviceHistory].slice(0, 20); localStorage.setItem('updatehub-device-history', JSON.stringify(state.deviceHistory)); showToast(`Profil ${state.device.brand} ${state.device.model} sélectionné`); render(); }));
  const profileForm = document.querySelector('#device-profile-form');
  if (profileForm) profileForm.addEventListener('submit', (event) => { event.preventDefault(); const data = Object.fromEntries(new FormData(profileForm).entries()); const existing = devices.find((device) => device.brand.toLowerCase() === String(data.brand).toLowerCase() && device.model.toLowerCase() === String(data.model).toLowerCase()); state.device = { ...(existing || { id: `custom-${Date.now()}`, type: 'Appareil', platform: 'Non renseignée', icon: '▣', support: 'À vérifier auprès du fabricant', source: '' }), ...data, brand: String(data.brand).trim(), model: String(data.model).trim() }; localStorage.setItem('updatehub-device', JSON.stringify(state.device)); state.deviceHistory = [{ at: new Date().toISOString(), brand: state.device.brand, model: state.device.model, variant: state.device.variant }, ...state.deviceHistory].slice(0, 20); localStorage.setItem('updatehub-device-history', JSON.stringify(state.deviceHistory)); showToast('Passeport appareil enregistré localement'); render(); });
  const detect = document.querySelector('#detect-device');
  if (detect) detect.addEventListener('click', () => { const facts = { userAgent: navigator.userAgent, langue: navigator.language, plateforme: navigator.platform || 'Non fournie', connexion: navigator.onLine ? 'En ligne' : 'Hors ligne', serviceWorker: 'serviceWorker' in navigator ? 'Disponible' : 'Non disponible', push: 'PushManager' in window ? 'Disponible' : 'Non disponible' }; state.diagnostic = facts; state.view = 'diagnostic'; render(); });
  const runDiagnostic = document.querySelector('#run-diagnostic');
  if (runDiagnostic) runDiagnostic.addEventListener('click', async () => { const facts = { userAgent: navigator.userAgent, langue: navigator.language, plateforme: navigator.platform || 'Non fournie', connexion: navigator.onLine ? 'En ligne' : 'Hors ligne', serviceWorker: 'serviceWorker' in navigator ? 'Disponible' : 'Non disponible', push: 'PushManager' in window ? 'Disponible' : 'Non disponible' }; if (navigator.storage?.estimate) { const estimate = await navigator.storage.estimate(); facts.stockage = `${formatBytes(estimate.usage || 0)} utilisés / ${formatBytes(estimate.quota || 0)} disponibles`; } state.diagnostic = facts; render(); showToast('Analyse locale terminée'); });
  const fileInput = document.querySelector('#file-input');
  if (fileInput) fileInput.addEventListener('change', async (event) => { const file = event.target.files?.[0]; if (!file) return; try { await inspectFile(file); } catch { showToast('Impossible de calculer l’empreinte du fichier'); } });
  const clearFile = document.querySelector('#clear-file');
  if (clearFile) clearFile.addEventListener('click', () => { state.fileInspection = null; localStorage.removeItem('updatehub-last-file'); render(); });
  const installPwa = document.querySelector('#install-pwa');
  if (installPwa) installPwa.addEventListener('click', async () => { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; state.pwaInstallAvailable = false; render(); });
  const vpcPower = document.querySelector('#vpc-power');
  if (vpcPower) vpcPower.addEventListener('click', () => { if (state.virtualPc.powered) { state.virtualPc.powered = false; state.virtualPc.booting = false; state.virtualPc.notifications = [...state.virtualPc.notifications, { title: 'Système arrêté', body: 'Le PC virtuel a été arrêté sans toucher à votre appareil.' }].slice(-8); saveVirtualPc(); render(); return; } state.virtualPc.booting = true; saveVirtualPc(); render(); setTimeout(() => { state.virtualPc.booting = false; state.virtualPc.powered = true; state.virtualPc.points = Math.max(state.virtualPc.points, 10); state.virtualPc.missions.start = true; if (!state.virtualPc.badges.includes('Premier démarrage')) state.virtualPc.badges.push('Premier démarrage'); state.virtualPc.notifications = [...state.virtualPc.notifications, { title: 'Démarrage terminé', body: 'Le bureau virtuel est prêt.' }].slice(-8); saveVirtualPc(); render(); showToast('PC virtuel démarré'); }, 900); });
  document.querySelectorAll('[data-vpc-window]').forEach((button) => button.addEventListener('click', () => { if (!state.virtualPc.powered) return; state.virtualPc.window = button.dataset.vpcWindow === 'close' ? 'welcome' : button.dataset.vpcWindow; saveVirtualPc(); render(); }));
  document.querySelectorAll('[data-vpc-lesson]').forEach((button) => button.addEventListener('click', () => { state.virtualPc.lesson = button.dataset.vpcLesson; state.virtualPc.points += 5; state.virtualPc.missions.identify = true; state.virtualPc.missions.lesson = true; if (!state.virtualPc.badges.includes('Explorateur des composants')) state.virtualPc.badges.push('Explorateur des composants'); saveVirtualPc(); render(); }));
  document.querySelectorAll('[data-vpc-issue]').forEach((button) => button.addEventListener('click', () => { state.virtualPc.issue = button.dataset.vpcIssue; state.virtualPc.solved = false; saveVirtualPc(); render(); }));
  const vpcSolve = document.querySelector('#vpc-solve');
  if (vpcSolve) vpcSolve.addEventListener('click', () => { state.virtualPc.solved = !state.virtualPc.solved; if (state.virtualPc.solved) { state.virtualPc.points += 25; state.virtualPc.missions.diagnose = true; if (!state.virtualPc.badges.includes('Technicien débutant')) state.virtualPc.badges.push('Technicien débutant'); state.virtualPc.notifications = [...state.virtualPc.notifications, { title: 'Diagnostic réussi', body: 'Le simulateur confirme votre résolution.' }].slice(-8); } saveVirtualPc(); render(); showToast(state.virtualPc.solved ? 'Diagnostic simulé réussi' : 'Nouveau diagnostic prêt'); });
  const mountNext = document.querySelector('#vpc-mount-next');
  if (mountNext) mountNext.addEventListener('click', () => { state.virtualPc.mountStep = state.virtualPc.mountStep >= 3 ? 0 : state.virtualPc.mountStep + 1; state.virtualPc.points += 5; if (state.virtualPc.mountStep >= 3 && !state.virtualPc.badges.includes('Monteur virtuel')) state.virtualPc.badges.push('Monteur virtuel'); saveVirtualPc(); render(); });
  const hintButton = document.querySelector('#vpc-hint');
  if (hintButton) hintButton.addEventListener('click', () => { state.virtualPc.hintLevel = Math.min(3, state.virtualPc.hintLevel + 1); saveVirtualPc(); render(); });
  document.querySelectorAll('[data-vpc-setting]').forEach((button) => button.addEventListener('click', () => { const key = button.dataset.vpcSetting; state.virtualPc.settings[key] = !state.virtualPc.settings[key]; saveVirtualPc(); render(); }));
  document.querySelectorAll('[data-vpc-key]').forEach((button) => button.addEventListener('click', () => { const key = button.dataset.vpcKey; state.virtualPc.keyboardText = key === '⌫' ? state.virtualPc.keyboardText.slice(0, -1) : `${state.virtualPc.keyboardText}${key === 'Espace' ? ' ' : key}`; saveVirtualPc(); const input = document.querySelector('#vpc-keyboard-input'); if (input) input.value = state.virtualPc.keyboardText; }));
  const mousePad = document.querySelector('#vpc-mouse-pad');
  if (mousePad) mousePad.addEventListener('pointerdown', (event) => { const rect = mousePad.getBoundingClientRect(); state.virtualPc.mouseX = Math.round(((event.clientX - rect.left) / rect.width) * 100); state.virtualPc.mouseY = Math.round(((event.clientY - rect.top) / rect.height) * 100); saveVirtualPc(); render(); });
  const vpcWallpaper = document.querySelector('#vpc-wallpaper');
  if (vpcWallpaper) vpcWallpaper.addEventListener('change', (event) => { state.virtualPc.wallpaper = event.target.value; saveVirtualPc(); render(); });
  const vpcNotes = document.querySelector('#vpc-notes');
  if (vpcNotes) vpcNotes.addEventListener('input', (event) => { state.virtualPc.notes = event.target.value.slice(0, 5000); saveVirtualPc(); });
  document.querySelectorAll('[data-vpc-drag]').forEach((bar) => bar.addEventListener('pointerdown', (event) => { const screen = bar.closest('.virtual-screen'); const windowEl = bar.closest('.virtual-window'); if (!screen || !windowEl) return; const startX = event.clientX; const startY = event.clientY; const initialX = state.virtualPc.windowX; const initialY = state.virtualPc.windowY; const move = (moveEvent) => { state.virtualPc.windowX = Math.max(0, Math.min(55, initialX + ((moveEvent.clientX - startX) / screen.clientWidth) * 100)); state.virtualPc.windowY = Math.max(0, Math.min(60, initialY + ((moveEvent.clientY - startY) / screen.clientHeight) * 100)); windowEl.style.left = `${state.virtualPc.windowX}%`; windowEl.style.top = `${state.virtualPc.windowY}%`; }; const up = () => { saveVirtualPc(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up, { once: true }); }));
  document.querySelectorAll('[data-vpc-resize]').forEach((handle) => handle.addEventListener('pointerdown', (event) => { event.preventDefault(); const screen = handle.closest('.virtual-screen'); if (!screen) return; const startX = event.clientX; const initialW = state.virtualPc.windowW; const move = (moveEvent) => { state.virtualPc.windowW = Math.max(45, Math.min(96, initialW + ((moveEvent.clientX - startX) / screen.clientWidth) * 100)); const windowEl = handle.closest('.virtual-window'); if (windowEl) windowEl.style.width = `${state.virtualPc.windowW}%`; }; const up = () => { saveVirtualPc(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up, { once: true }); }));
  document.querySelectorAll('[data-vpc-ask]').forEach((button) => button.addEventListener('click', async () => { const question = button.dataset.vpcAsk; state.virtualPc.assistant = virtualPcOfflineAnswer(question); saveVirtualPc(); render(); try { const response = await fetch('/api/virtual-assistant', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ question, context: `PC ${state.virtualPc.powered ? 'allumé' : 'éteint'}, leçon ${state.virtualPc.lesson}, diagnostic ${state.virtualPc.issue}, points ${state.virtualPc.points}` }) }); const payload = await response.json(); if (response.ok && payload.answer) { state.virtualPc.assistant = payload.answer; saveVirtualPc(); render(); } } catch { /* Le mode hors ligne reste affiché. */ } }));
  const assistantQuestion = document.querySelector('#assistant-question');
  const askAssistant = document.querySelector('#ask-assistant');
  if (askAssistant && assistantQuestion) askAssistant.addEventListener('click', () => { state.assistantAnswer = assistantResponse(assistantQuestion.value || ''); render(); });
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

async function loadSystemStatus() {
  try {
    const [healthResponse, pushResponse] = await Promise.all([fetch('/api/health', { headers: { accept: 'application/json' } }), fetch('/api/push/public-key', { headers: { accept: 'application/json' } })]);
    state.systemStatus = { loading: false, health: healthResponse.ok ? await healthResponse.json() : null, push: pushResponse.ok ? await pushResponse.json() : null };
    if (['security', 'admin'].includes(state.view)) render();
  } catch {
    state.systemStatus = { loading: false, health: null, push: null };
  }
}

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
render();
loadLiveFeeds();
loadSystemStatus();
