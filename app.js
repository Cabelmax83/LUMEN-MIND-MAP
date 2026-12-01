/* ============================================================
   LUMEN — Carte mentale interactive
   Application autonome : aucun build, aucune dépendance externe.
   Le contenu est dans data.js. L'interface est dans ce fichier.
   ============================================================ */
'use strict';

/* ---------- Utilitaires ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const escapeAttr = esc;

const deepClone = (value) => JSON.parse(JSON.stringify(value));

const normalize = (value = '') => String(value)
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const plainText = (html = '') => {
  const div = document.createElement('div');
  div.innerHTML = html;
  return (div.textContent || '').replace(/\s+/g, ' ').trim();
};

const debounce = (fn, delay = 150) => {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const slug = (value = '') => normalize(value)
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 48) || 'noeud';

const readJSON = (raw) => {
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
};

const download = (filename, content, mime = 'text/plain;charset=utf-8') => {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }
};

const toast = (message, type = '') => {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.className = `toast show ${type}`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { el.className = 'toast'; }, 2800);
};

/* ---------- Icônes (SVG inline) ---------- */
const ICONS = {
  lantern: '<path d="M11 8.5h10M12.5 8.5V6.8a3.5 3.5 0 0 1 7 0v1.7"/><path d="M10.2 10.2h11.6l1.4 12.1a2.8 2.8 0 0 1-2.8 3.1H11.6a2.8 2.8 0 0 1-2.8-3.1l1.4-12.1Z"/><path d="M16 14.2c1.6 1.5 2.4 2.7 2.4 3.9a2.4 2.4 0 0 1-4.8 0c0-1.2.8-2.4 2.4-3.9Z" fill="currentColor" stroke="none"/><path d="M13.5 22.8h5"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-1.8 4.6-4.6 1.8 1.8-4.6 4.6-1.8Z"/>',
  folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  gamepad: '<path d="M7 8h10a4 4 0 0 1 3.9 4.9l-.8 3.6a2.5 2.5 0 0 1-4.3 1.2L14 16h-4l-1.8 1.7a2.5 2.5 0 0 1-4.3-1.2l-.8-3.6A4 4 0 0 1 7 8Z"/><path d="M8 11v3M6.5 12.5h3M16 11.5h.01M18 13.5h.01"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/>',
  database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 3 3-3 3M13 15h4"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L4 17l3 3 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.5-2.5 2.1-3.1Z"/>',
  rocket: '<path d="M13.5 4.5c3-2 6-1.5 6-1.5s.5 3-1.5 6l-5 5-3-3 3.5-6.5Z"/><path d="M9.5 14.5 6 18M8 11l-3 1-2 3 4-1M13 16l-1 4 3-2 1-3"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
  camera: '<path d="M4 8h3l1.5-2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 4 8Z"/><circle cx="12" cy="13" r="3.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  flame: '<path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5.3 2 1 3 2 3.5.5-2 .5-4 0-7Z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.2 7.2 20 18M8.2 16.8 20 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10M8 12h8M8 5h5a3 3 0 0 1 3 3v2"/>',
  play: '<path d="M8 5.5v13l10-6.5-10-6.5Z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  chevronRight: '<path d="m9 5 7 7-7 7"/>',
  chevronDown: '<path d="m5 9 7 7 7-7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  edit: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m13.5 6.5 4 4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M4 4h16"/>',
  expand: '<path d="M4 9V4h5M20 15v5h-5M4 15v5h5M20 9V4h-5"/>',
  collapse: '<path d="M9 4v5H4M15 20v-5h5M9 20v-5H4M15 4v5h5"/>',
  fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  warning: '<path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/>',
  tip: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/>',
  link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M18.5 12A7 7 0 0 0 6 7.5L4 10M5.5 12A7 7 0 0 0 18 16.5l2-2.5"/>',
  file: '<path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  arrowRight: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  sparkles: '<path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  dot: '<circle cx="12" cy="12" r="3.5"/>'
};

const icon = (name = 'dot', className = '') => {
  const body = ICONS[name] || ICONS.dot;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
};

/* ---------- Palette ---------- */
const PALETTE = {
  gold: '#e7b45c',
  amber: '#f0a35e',
  teal: '#4fc3b0',
  violet: '#a78bfa',
  rose: '#f472b6',
  sky: '#60a5fa',
  lime: '#a3e635',
  orange: '#fb923c',
  indigo: '#818cf8',
  slate: '#94a3b8',
  red: '#f2766b',
  green: '#63d6a4'
};

const LIGHT_PALETTE = {
  gold: '#9a6514', amber: '#b96b2a', teal: '#1f8f7e', violet: '#6d4fd0',
  rose: '#c23f86', sky: '#2f6fbf', lime: '#5f8f12', orange: '#c05a1a',
  indigo: '#4f56c9', slate: '#5b6b82', red: '#b8443a', green: '#1f8f64'
};

const accentColor = (name) => (state.theme === 'light' ? LIGHT_PALETTE : PALETTE)[name] || PALETTE.gold;

/* ---------- État ---------- */
const KEY_DATA = 'lumen.mindmap.data.v1';
const KEY_UI = 'lumen.mindmap.ui.v1';
const PADDING = 130;
const GAP_X = 86;
const GAP_Y = 20;

const state = {
  data: null,
  original: null,
  index: new Map(),
  meta: new Map(),
  layout: new Map(),
  visible: [],
  collapsed: new Set(),
  visited: new Set(),
  selected: null,
  theme: 'dark',
  depth: 1,
  zoom: 1,
  panX: 0,
  panY: 0,
  worldW: 0,
  worldH: 0,
  codeStore: new Map(),
  codeSeq: 0,
  searchText: new Map(),
  results: [],
  searchActive: -1,
  dataIsLocal: false,
  anim: null,
  didDrag: false
};

let editorState = null;
let lightboxEl = null;

/* ---------- Index et profondeur ---------- */
function uniqueId(base, used) {
  let id = base || 'noeud';
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  return id;
}

function buildIndex() {
  state.index.clear();
  state.meta.clear();
  state.layout.clear();
  const used = new Set();

  const walk = (node, parentId, depth, inheritedAccent) => {
    if (!node || typeof node !== 'object') return;
    if (!node.id) node.id = uniqueId(slug(node.title || 'noeud'), used);
    if (used.has(node.id)) node.id = uniqueId(node.id, used);
    used.add(node.id);

    const accent = node.accent || inheritedAccent || 'gold';
    const path = parentId ? [...state.meta.get(parentId).path, node.id] : [node.id];
    state.index.set(node.id, node);
    state.meta.set(node.id, { parentId, depth, accent, path, descendants: 0 });

    if (!Array.isArray(node.children)) node.children = [];
    node.children.forEach((child) => walk(child, node.id, depth + 1, accent));
  };

  walk(state.data.root, null, 0, state.data.root.accent || 'gold');

  for (const [id, node] of state.index) {
    let count = 0;
    const stack = [...(node.children || [])];
    while (stack.length) {
      const item = stack.pop();
      count += 1;
      stack.push(...(item.children || []));
    }
    state.meta.get(id).descendants = count;
  }

  state.searchText.clear();
  for (const [id, node] of state.index) {
    const parts = [
      node.title, node.subtitle, (node.tags || []).join(' '), node.summary,
      plainText(node.body), node.method?.sig, node.method?.description,
      ...(node.code || []).map((c) => c.title)
    ];
    state.searchText.set(id, normalize(parts.filter(Boolean).join(' ')));
  }
}

function visibleChildren(node) {
  return state.collapsed.has(node.id) ? [] : (node.children || []);
}

function collectVisible(node, out) {
  out.push(node);
  visibleChildren(node).forEach((child) => collectVisible(child, out));
}

function dims(node) {
  if (node.id === state.data.root.id) return { w: 360, h: 200 };
  return { w: 300, h: 108 };
}

function computeSubtree(node) {
  const { w, h } = dims(node);
  const kids = visibleChildren(node);
  let subH = h;

  if (kids.length) {
    let total = 0;
    kids.forEach((child, index) => {
      computeSubtree(child);
      total += state.layout.get(child.id).subH + (index ? GAP_Y : 0);
    });
    subH = Math.max(h, total);
  }

  state.layout.set(node.id, { w, h, subH, x: 0, y: 0 });
}

function assignPositions(node, top, x) {
  const L = state.layout.get(node.id);
  const kids = visibleChildren(node);
  L.x = x;

  if (!kids.length) {
    L.y = top + L.subH / 2;
    return;
  }

  let total = 0;
  kids.forEach((child, index) => {
    total += state.layout.get(child.id).subH + (index ? GAP_Y : 0);
  });
  let cursor = top + (L.subH - total) / 2;

  kids.forEach((child) => {
    assignPositions(child, cursor, x + L.w + GAP_X);
    cursor += state.layout.get(child.id).subH + GAP_Y;
  });

  const first = state.layout.get(kids[0].id).y;
  const last = state.layout.get(kids[kids.length - 1].id).y;
  const average = (first + last) / 2;
  L.y = clamp(average, top + L.h / 2, top + L.subH - L.h / 2);
}

function collapsedForDepth(level) {
  const set = new Set();
  if (level >= 99) return set;
  for (const [id, meta] of state.meta) {
    const node = state.index.get(id);
    if ((node.children || []).length && meta.depth >= level) set.add(id);
  }
  return set;
}

/* ---------- Rendu de la carte ---------- */
function render({ fit = false, animateFit = true } = {}) {
  if (!state.data || !state.data.root) return;

  state.visible = [];
  collectVisible(state.data.root, state.visible);

  computeSubtree(state.data.root);
  assignPositions(state.data.root, 0, PADDING);

  let minY = Infinity;
  let maxY = -Infinity;
  let maxX = 0;

  for (const node of state.visible) {
    const L = state.layout.get(node.id);
    minY = Math.min(minY, L.y - L.h / 2);
    maxY = Math.max(maxY, L.y + L.h / 2);
    maxX = Math.max(maxX, L.x + L.w);
  }

  const shift = PADDING - minY;
  for (const node of state.visible) {
    state.layout.get(node.id).y += shift;
  }

  state.worldW = maxX + PADDING;
  state.worldH = (maxY + shift) + PADDING;

  const world = $('#world');
  const edges = $('#edges');
  const nodes = $('#nodes');

  world.style.width = `${state.worldW}px`;
  world.style.height = `${state.worldH}px`;
  edges.setAttribute('width', state.worldW);
  edges.setAttribute('height', state.worldH);
  edges.setAttribute('viewBox', `0 0 ${state.worldW} ${state.worldH}`);

  nodes.innerHTML = state.visible.map(cardHTML).join('');
  edges.innerHTML = edgesHTML();

  updateSelectionVisuals();
  applyTransform();
  updateStats();

  if (fit) fitView(animateFit);
}

function cardHTML(node) {
  const L = state.layout.get(node.id);
  const meta = state.meta.get(node.id);
  const accent = accentColor(meta.accent);
  const isRoot = node.id === state.data.root.id;
  const kids = node.children || [];
  const hasKids = kids.length > 0;
  const isCollapsed = state.collapsed.has(node.id);
  const methods = kids.filter((child) => child.method).length;
  const tags = (node.tags || []).slice(0, 2);
  const classes = [
    'node',
    isRoot ? 'root' : '',
    state.selected === node.id ? 'selected' : '',
    state.visited.has(node.id) ? 'visited' : '',
    meta.path.includes(state.selected) && state.selected !== node.id ? 'in-path' : ''
  ].filter(Boolean).join(' ');

  if (isRoot) {
    const stats = getStats();
    return `<article class="${classes}" data-id="${escapeAttr(node.id)}" style="left:${L.x}px;top:${L.y - L.h / 2}px;--w:${L.w}px;--h:${L.h}px;--accent:${accent}" tabindex="0" role="treeitem" aria-label="${escapeAttr(node.title)}">
      <div class="root-watermark">${icon('lantern')}</div>
      <div class="root-kicker">${esc(node.kicker || 'Carte mentale · Projet Python')}</div>
      <h3>${esc(node.title)}</h3>
      <p class="root-subtitle">${esc(node.subtitle || '')}</p>
      <div class="root-chips">
        <span class="root-chip">${stats.modules} modules</span>
        <span class="root-chip">${stats.methods} méthodes</span>
        <span class="root-chip">${stats.assets} assets</span>
      </div>
      <div class="root-hint">Cliquez sur une branche pour explorer</div>
    </article>`;
  }

  return `<article class="${classes}" data-id="${escapeAttr(node.id)}" style="left:${L.x}px;top:${L.y - L.h / 2}px;--w:${L.w}px;--h:${L.h}px;--accent:${accent}" tabindex="0" role="treeitem" aria-expanded="${hasKids ? String(!isCollapsed) : 'false'}" aria-selected="${state.selected === node.id}" aria-label="${escapeAttr(node.title)}">
    <div class="node-head">
      <div class="node-icon">${icon(node.icon || 'dot')}</div>
      <div class="node-text">
        <h3>${esc(node.title)}</h3>
        <p>${esc(node.subtitle || '')}</p>
      </div>
      ${hasKids ? `<button class="node-toggle" data-toggle="${escapeAttr(node.id)}" title="${isCollapsed ? 'Déplier' : 'Replier'}" aria-label="${isCollapsed ? 'Déplier' : 'Replier'} ${escapeAttr(node.title)}">${icon(isCollapsed ? 'chevronRight' : 'chevronDown')}<span>${kids.length > 99 ? '99+' : kids.length}</span></button>` : ''}
    </div>
    <div class="node-foot">
      ${tags.map((tag) => `<span class="node-tag">${esc(tag)}</span>`).join('')}
      ${methods ? `<span class="node-count">${methods} méthode${methods > 1 ? 's' : ''}</span>` : `<span class="node-count">${meta.descendants} nœud${meta.descendants > 1 ? 's' : ''}</span>`}
      <span class="visited-mark" title="Exploré">${icon('check')}</span>
    </div>
  </article>`;
}

function edgesHTML() {
  let out = '';
  for (const parent of state.visible) {
    const kids = visibleChildren(parent);
    if (!kids.length) continue;
    const P = state.layout.get(parent.id);
    const x1 = P.x + P.w;
    const y1 = P.y;

    for (const child of kids) {
      const C = state.layout.get(child.id);
      const x2 = C.x;
      const y2 = C.y;
      const dx = Math.max(36, (x2 - x1) * 0.52);
      const accent = accentColor(state.meta.get(child.id).accent);
      const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      out += `<path class="edge" data-child="${escapeAttr(child.id)}" data-parent="${escapeAttr(parent.id)}" style="--edge-color:${accent}" d="${d}"></path>`;
      out += `<circle class="edge-dot" data-dot="${escapeAttr(child.id)}" cx="${x2}" cy="${y2}" r="2.3" style="--edge-color:${accent}"></circle>`;
    }
  }
  return out;
}

function updateSelectionVisuals() {
  const path = state.selected ? (state.meta.get(state.selected)?.path || []) : [];
  const pathSet = new Set(path);

  $$('.node').forEach((el) => {
    const id = el.dataset.id;
    el.classList.toggle('selected', id === state.selected);
    el.classList.toggle('in-path', pathSet.has(id) && id !== state.selected);
    if (el.getAttribute('role') === 'treeitem') {
      el.setAttribute('aria-selected', String(id === state.selected));
    }
  });

  $$('.edge').forEach((el) => {
    const active = pathSet.has(el.dataset.child) && pathSet.has(el.dataset.parent);
    el.classList.toggle('active', active);
  });

  $$('.edge-dot').forEach((el) => {
    el.classList.toggle('active', pathSet.has(el.dataset.dot));
  });
}

/* ---------- Statistiques ---------- */
function getStats() {
  let methods = 0;
  let assets = 0;
  for (const node of state.index.values()) {
    if (node.method) methods += 1;
    assets += (node.assets || []).length;
  }
  const modulesNode = state.index.get('modules');
  const modules = modulesNode ? (modulesNode.children || []).filter((c) => !c.method).length : 0;
  return { nodes: state.index.size, methods, assets, modules };
}

function updateStats() {
  const stats = getStats();
  const pct = stats.nodes ? Math.round((state.visited.size / stats.nodes) * 100) : 0;

  const set = (id, value) => { const el = $(id); if (el) el.textContent = value; };
  set('#statModules', stats.modules);
  set('#statNodes', stats.nodes);
  set('#statMethods', stats.methods);
  set('#statAssets', stats.assets);
  set('#progressText', `${pct}%`);
  set('#zoomLabel', `${Math.round(state.zoom * 100)}%`);

  const ring = $('#progressRing');
  if (ring) ring.style.setProperty('--p', pct);
  const version = $('#statusVersion');
  if (version) version.textContent = state.data.meta?.version || 'v1.0';
  const localDot = $('#localDot');
  if (localDot) localDot.hidden = !state.dataIsLocal;
}

/* ---------- Transformations ---------- */
function applyTransform() {
  const world = $('#world');
  if (!world) return;
  world.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${state.zoom})`;
  const label = $('#zoomLabel');
  if (label) label.textContent = `${Math.round(state.zoom * 100)}%`;
}

function animateView(targetX, targetY, targetZoom, duration = 420) {
  if (state.anim) cancelAnimationFrame(state.anim);
  const startX = state.panX;
  const startY = state.panY;
  const startZoom = state.zoom;
  const start = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  const step = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    const e = ease(t);
    state.panX = startX + (targetX - startX) * e;
    state.panY = startY + (targetY - startY) * e;
    state.zoom = startZoom + (targetZoom - startZoom) * e;
    applyTransform();
    if (t < 1) {
      state.anim = requestAnimationFrame(step);
    } else {
      state.anim = null;
    }
  };
  state.anim = requestAnimationFrame(step);
}

function fitView(animate = true) {
  if (!state.visible.length) return;
  const stage = $('#stage');
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  if (!sw || !sh) return;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const node of state.visible) {
    const L = state.layout.get(node.id);
    minX = Math.min(minX, L.x);
    minY = Math.min(minY, L.y - L.h / 2);
    maxX = Math.max(maxX, L.x + L.w);
    maxY = Math.max(maxY, L.y + L.h / 2);
  }

  const bw = maxX - minX;
  const bh = maxY - minY;
  const targetZoom = clamp(Math.min((sw - 150) / bw, (sh - 150) / bh, 1.05), 0.1, 1.15);
  const targetX = (sw - bw * targetZoom) / 2 - minX * targetZoom;
  const targetY = (sh - bh * targetZoom) / 2 - minY * targetZoom;

  if (animate) animateView(targetX, targetY, targetZoom);
  else {
    state.panX = targetX;
    state.panY = targetY;
    state.zoom = targetZoom;
    applyTransform();
  }
}

function fitSubtree(id, animate = true) {
  const node = state.index.get(id);
  if (!node) return;
  const stage = $('#stage');
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  if (!sw || !sh) return;

  const ids = [];
  const walk = (current) => {
    ids.push(current.id);
    if (!state.collapsed.has(current.id)) (current.children || []).forEach(walk);
  };
  walk(node);

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const childId of ids) {
    const L = state.layout.get(childId);
    if (!L) continue;
    minX = Math.min(minX, L.x);
    minY = Math.min(minY, L.y - L.h / 2);
    maxX = Math.max(maxX, L.x + L.w);
    maxY = Math.max(maxY, L.y + L.h / 2);
  }
  if (!Number.isFinite(minX)) return;

  const detailOpen = document.body.classList.contains('detail-open');
  const detailW = detailOpen ? Math.min(570, sw * 0.94) : 0;
  const usableW = Math.max(320, sw - detailW);
  const pad = 90;
  const bw = maxX - minX;
  const bh = maxY - minY;
  const targetZoom = clamp(Math.min((usableW - pad) / bw, (sh - pad) / bh, 1.05), 0.42, 1.15);
  const targetX = usableW / 2 - (minX + bw / 2) * targetZoom;
  const targetY = sh / 2 - (minY + bh / 2) * targetZoom;

  if (animate) animateView(targetX, targetY, targetZoom);
  else {
    state.panX = targetX;
    state.panY = targetY;
    state.zoom = targetZoom;
    applyTransform();
  }
}

function centerOnNode(id) {
  const L = state.layout.get(id);
  if (!L) return;
  const stage = $('#stage');
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  const detailOpen = document.body.classList.contains('detail-open');
  const detailW = detailOpen ? Math.min(570, sw * 0.94) : 0;
  const usableW = Math.max(320, sw - detailW);
  const targetZoom = clamp(Math.max(state.zoom, 0.72), 0.45, 1.2);
  const targetX = usableW / 2 - L.x * targetZoom;
  const targetY = sh * 0.47 - L.y * targetZoom;
  animateView(targetX, targetY, targetZoom);
}

/* ---------- Détail d'un nœud ---------- */
function sanitize(html = '') {
  const template = document.createElement('template');
  template.innerHTML = html;
  template.content.querySelectorAll('script,iframe,object,embed,link,meta,style').forEach((el) => el.remove());
  template.content.querySelectorAll('*').forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      if (/^on/i.test(attr.name) || /javascript:/i.test(attr.value)) el.removeAttribute(attr.name);
    });
  });
  return template.innerHTML;
}

function renderCode(code = []) {
  if (!Array.isArray(code) || !code.length) return '';
  return code.map((block) => {
    const id = `code-${++state.codeSeq}`;
    state.codeStore.set(id, block.source || '');
    const lines = String(block.source || '').replace(/\r\n/g, '\n').split('\n');
    const body = lines.map((line) => `<span class="code-line">${highlightLine(line, block.lang)}</span>`).join('');
    return `<figure class="codeblock">
      <figcaption>
        <span class="code-dots"><i></i><i></i><i></i></span>
        <span class="code-title">${esc(block.title || block.lang || 'Code')}</span>
        <button class="copy-code" data-copy-code="${id}" title="Copier ce code">${icon('copy')}Copier</button>
      </figcaption>
      <pre><code>${body}</code></pre>
    </figure>`;
  }).join('');
}

function highlightLine(line, lang) {
  if (!/^(python|py)$/i.test(lang || '')) return esc(line) || '&nbsp;';
  const re = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|with|try|except|finally|pass|break|continue|None|True|False|self|lambda|yield|global|nonlocal|assert|raise|del|is)\b|\b(\d+(?:\.\d+)?)\b/g;
  let out = '';
  let last = 0;
  let match;
  while ((match = re.exec(line))) {
    out += esc(line.slice(last, match.index));
    if (match[1]) out += `<span class="tok-com">${esc(match[1])}</span>`;
    else if (match[2]) out += `<span class="tok-str">${esc(match[2])}</span>`;
    else if (match[3]) out += `<span class="tok-key">${esc(match[3])}</span>`;
    else if (match[4]) out += `<span class="tok-num">${esc(match[4])}</span>`;
    last = re.lastIndex;
  }
  out += esc(line.slice(last));
  return out || '&nbsp;';
}

function renderAssets(assets = []) {
  if (!Array.isArray(assets) || !assets.length) return '';
  const single = assets.length === 1 ? ' single' : '';
  return `<div class="asset-grid${single}">
    ${assets.map((asset) => `<figure class="asset-card ${asset.wide ? 'wide' : ''}">
      <img src="${escapeAttr(asset.src)}" alt="${escapeAttr(asset.caption || '')}" loading="lazy" data-lightbox="${escapeAttr(asset.src)}" data-caption="${escapeAttr(asset.caption || '')}">
      <figcaption>${esc(asset.caption || '')}</figcaption>
    </figure>`).join('')}
  </div>`;
}

function paramsTable(params = []) {
  if (!Array.isArray(params) || !params.length) return '';
  return `<div class="table-wrap" style="margin-top:10px">
    <table class="table-compact">
      <thead><tr><th>Paramètre</th><th>Type</th><th>Description</th></tr></thead>
      <tbody>${params.map((p) => `<tr><td><code>${esc(p[0] || '')}</code></td><td>${esc(p[1] || '—')}</td><td>${esc(p[2] || '')}</td></tr>`).join('')}</tbody>
    </table>
  </div>`;
}

function methodBlock(node) {
  const m = node.method;
  if (!m) return '';
  return `<section class="section">
    <div class="section-head"><span class="eyebrow">Signature</span></div>
    ${m.sig ? `<figure class="codeblock"><figcaption><span class="code-dots"><i></i><i></i><i></i></span><span class="code-title">${esc(node.title)}</span></figcaption><pre><code><span class="code-line">${highlightLine(m.sig, 'python')}</span></code></pre></figure>` : ''}
    ${paramsTable(m.params)}
    ${m.returns ? `<div class="method-return">Retourne : <code>${esc(m.returns)}</code></div>` : ''}
  </section>`;
}

function methodListHTML(node) {
  const methods = (node.children || []).filter((child) => child.method);
  if (!methods.length) return '';
  return `<section class="section">
    <div class="section-head"><span class="eyebrow">Méthodes</span><span class="section-count">${methods.length}</span></div>
    <p class="prose" style="margin-bottom:10px">Cliquez sur une méthode pour déplier sa signature, ses paramètres et ses exemples.</p>
    <div class="method-list">
      ${methods.map((m) => `<details class="method">
        <summary>
          <code class="method-sig">${esc(m.method.sig || m.title)}</code>
          <span class="method-title">${esc(m.title)}</span>
          ${icon('chevronRight', 'method-chevron')}
        </summary>
        <div class="method-body">
          ${m.summary ? `<p class="lead" style="font-size:12.5px;margin:10px 0">${esc(m.summary)}</p>` : ''}
          ${m.body ? `<div class="prose">${sanitize(m.body)}</div>` : ''}
          ${paramsTable(m.method.params)}
          ${m.method.returns ? `<div class="method-return">Retourne : <code>${esc(m.method.returns)}</code></div>` : ''}
          ${renderCode(m.code)}
          <button class="action-btn" data-open="${escapeAttr(m.id)}">Ouvrir le nœud ${icon('arrowRight')}</button>
        </div>
      </details>`).join('')}
    </div>
  </section>`;
}

function detailHTML(node) {
  const meta = state.meta.get(node.id);
  const accent = accentColor(meta.accent);
  const breadcrumb = meta.path.map((id, index) => {
    const item = state.index.get(id);
    const last = index === meta.path.length - 1;
    return `${index ? '<span class="crumb-sep">/</span>' : ''}${last
      ? `<span class="crumb-current">${esc(item.title)}</span>`
      : `<button data-open="${escapeAttr(id)}">${esc(item.title)}</button>`}`;
  }).join('');

  const kids = node.children || [];
  const methodKids = kids.filter((child) => child.method);
  const otherKids = kids.filter((child) => !child.method);
  const isVisited = state.visited.has(node.id);

  return `<div class="detail-hero" style="--accent:${accent}">
    <div class="detail-topline">
      <div class="breadcrumb">${breadcrumb}</div>
      <button class="detail-close" data-close-detail aria-label="Fermer le panneau">${icon('close')}</button>
    </div>
    <div class="detail-title-row">
      <div class="detail-icon">${icon(node.icon || 'dot')}</div>
      <div>
        <h2>${esc(node.title)}</h2>
        <p class="detail-subtitle">${esc(node.subtitle || '')}</p>
      </div>
    </div>
    ${(node.tags || []).length ? `<div class="detail-tags">${node.tags.map((tag) => `<span class="detail-tag">${esc(tag)}</span>`).join('')}</div>` : ''}
    <div class="detail-actions">
      <button class="action-btn ${isVisited ? 'primary' : ''}" data-toggle-read="${escapeAttr(node.id)}">${icon(isVisited ? 'check' : 'eye')}${isVisited ? 'Exploré' : 'Marquer comme exploré'}</button>
      <button class="action-btn" data-edit-node="${escapeAttr(node.id)}">${icon('edit')}Modifier</button>
      <button class="action-btn" data-copy-link="${escapeAttr(node.id)}">${icon('link')}Copier le lien</button>
      <button class="action-btn" data-center-node="${escapeAttr(node.id)}">${icon('fit')}Centrer</button>
    </div>
  </div>
  <div class="detail-body">
    ${node.summary ? `<section class="section"><p class="lead">${esc(node.summary)}</p></section>` : ''}
    ${node.body ? `<section class="section"><div class="prose">${sanitize(node.body)}</div></section>` : ''}
    ${methodBlock(node)}
    ${methodListHTML(node)}
    ${node.code ? `<section class="section"><div class="section-head"><span class="eyebrow">Exemples de code</span><span class="section-count">${node.code.length}</span></div>${renderCode(node.code)}</section>` : ''}
    ${node.assets ? `<section class="section"><div class="section-head"><span class="eyebrow">Assets</span><span class="section-count">${node.assets.length}</span></div>${renderAssets(node.assets)}</section>` : ''}
    ${otherKids.length ? `<section class="section"><div class="section-head"><span class="eyebrow">Sous-thèmes</span><span class="section-count">${otherKids.length}</span></div><div class="child-grid">${otherKids.map((child) => `<button class="child-card" data-open="${escapeAttr(child.id)}"><span class="child-dot"></span>${esc(child.title)}<span>${state.meta.get(child.id).descendants}</span></button>`).join('')}</div></section>` : ''}
    ${(node.links || []).length ? `<section class="section"><div class="section-head"><span class="eyebrow">Voir aussi</span></div><div class="link-chips">${node.links.map((id) => { const target = state.index.get(id); return target ? `<button class="link-chip" data-open="${escapeAttr(id)}">${icon('link')}${esc(target.title)}</button>` : ''; }).join('')}</div></section>` : ''}
    <section class="section" style="margin-top:34px;padding-top:14px;border-top:1px solid var(--line)">
      <div class="data-status">
        <span class="badge">${esc(node.id)}</span>
        <span>${meta.path.map((id) => esc(state.index.get(id).title)).join(' → ')}</span>
      </div>
    </section>
  </div>`;
}

function openDetail(id, { center = false, mark = true } = {}) {
  const node = state.index.get(id);
  if (!node) return;

  state.selected = id;
  if (mark) markVisited(id);

  const inner = $('#detailInner');
  const panel = $('#detail');
  const scroll = $('#detailScroll');
  inner.innerHTML = detailHTML(node);
  if (scroll) scroll.scrollTop = 0;
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('detail-open');
  if (window.innerWidth < 900) $('#scrim').hidden = false;

  updateSelectionVisuals();
  if (center) centerOnNode(id);
}

function closeDetail() {
  document.body.classList.remove('detail-open');
  $('#detail').setAttribute('aria-hidden', 'true');
  $('#scrim').hidden = true;
}

function markVisited(id) {
  if (!state.visited.has(id)) {
    state.visited.add(id);
    saveUI();
    updateStats();
    const card = $(`.node[data-id="${CSS.escape(id)}"]`);
    if (card) card.classList.add('visited');
  }
}

function toggleVisited(id) {
  if (state.visited.has(id)) state.visited.delete(id);
  else state.visited.add(id);
  saveUI();
  updateStats();
  const card = $(`.node[data-id="${CSS.escape(id)}"]`);
  if (card) card.classList.toggle('visited', state.visited.has(id));
  openDetail(id, { mark: false });
}

/* ---------- Persistance ---------- */
function saveUI() {
  try {
    localStorage.setItem(KEY_UI, JSON.stringify({
      theme: state.theme,
      visited: [...state.visited],
      collapsed: [...state.collapsed],
      depth: state.depth,
      initialized: true
    }));
  } catch { /* quota / mode privé */ }
}

function saveData() {
  try {
    localStorage.setItem(KEY_DATA, JSON.stringify(state.data));
    state.dataIsLocal = true;
    updateStats();
  } catch {
    toast('Impossible d’enregistrer localement (quota dépassé).', 'error');
  }
}

/* ---------- Profondeur ---------- */
function setDepth(level, { fit = true } = {}) {
  state.depth = level;
  state.collapsed = collapsedForDepth(level);
  saveUI();
  updateDepthLabel();
  render({ fit });
}

function updateDepthLabel() {
  const labels = { 1: 'Niv. 1', 2: 'Niv. 2', 3: 'Niv. 3', 99: 'Tout' };
  const btn = $('#btnDepth');
  if (btn) btn.textContent = labels[state.depth] || 'Niv. 1';
}

function cycleDepth() {
  const order = [1, 2, 3, 99];
  const index = order.indexOf(state.depth);
  setDepth(order[(index + 1) % order.length]);
  toast(`Affichage : ${state.depth === 99 ? 'tous les niveaux' : `niveau ${state.depth}`}`);
}

/* ---------- Thème ---------- */
function updateThemeIcon() {
  const el = $('#themeIcon');
  if (el) el.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon');
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = state.theme;
  updateThemeIcon();
  saveUI();
  render();
  toast(state.theme === 'dark' ? 'Thème sombre' : 'Thème clair');
}

/* ---------- Sélection / navigation ---------- */
function selectNode(id, { open = true, center = false } = {}) {
  if (!state.index.has(id)) return;
  state.selected = id;
  updateSelectionVisuals();
  if (open) openDetail(id, { center });
  else if (center) centerOnNode(id);
}

function toggleNode(id) {
  if (!state.index.has(id)) return;
  const node = state.index.get(id);
  if (!(node.children || []).length) return;

  const wasCollapsed = state.collapsed.has(id);
  if (wasCollapsed) state.collapsed.delete(id);
  else state.collapsed.add(id);

  saveUI();
  render();
  if (wasCollapsed) fitSubtree(id);
}

function expandNode(id) {
  if (state.collapsed.has(id)) {
    state.collapsed.delete(id);
    saveUI();
    render();
    fitSubtree(id);
  }
}

function collapseNode(id) {
  const node = state.index.get(id);
  if (node && (node.children || []).length && !state.collapsed.has(id)) {
    state.collapsed.add(id);
    saveUI();
    render();
  }
}

function revealNode(id) {
  const meta = state.meta.get(id);
  if (!meta) return;
  let parent = meta.parentId;
  while (parent) {
    state.collapsed.delete(parent);
    parent = state.meta.get(parent)?.parentId || null;
  }
  saveUI();
  render();
  state.selected = id;
  updateSelectionVisuals();
  openDetail(id, { center: true });
}

function navigate(direction) {
  if (!state.selected) {
    selectNode(state.data.root.id, { open: false, center: true });
    return;
  }
  const meta = state.meta.get(state.selected);
  const node = state.index.get(state.selected);
  if (!meta || !node) return;

  if (direction === 'left') {
    if ((node.children || []).length && !state.collapsed.has(node.id)) {
      collapseNode(node.id);
      return;
    }
    if (meta.parentId) selectNode(meta.parentId, { open: false, center: true });
    return;
  }

  if (direction === 'right') {
    if ((node.children || []).length && state.collapsed.has(node.id)) {
      expandNode(node.id);
      return;
    }
    const first = (node.children || [])[0];
    if (first) selectNode(first.id, { open: false, center: true });
    return;
  }

  const parent = meta.parentId ? state.index.get(meta.parentId) : null;
  const siblings = parent ? (parent.children || []) : [state.data.root];
  const current = siblings.findIndex((item) => item.id === state.selected);
  const nextIndex = direction === 'up' ? current - 1 : current + 1;
  if (nextIndex >= 0 && nextIndex < siblings.length) {
    selectNode(siblings[nextIndex].id, { open: false, center: true });
  }
}

function ensureSelectedVisible() {
  if (!state.selected) return;
  const L = state.layout.get(state.selected);
  if (!L) return;
  const stage = $('#stage');
  const sx = L.x * state.zoom + state.panX;
  const sy = L.y * state.zoom + state.panY;
  if (sx < 90 || sx > stage.clientWidth - 90 || sy < 80 || sy > stage.clientHeight - 80) {
    centerOnNode(state.selected);
  }
}

/* ---------- Recherche ---------- */
function runSearch(query) {
  const q = normalize(query.trim());
  const results = $('#searchResults');
  if (!results) return;

  if (q.length < 2) {
    state.results = [];
    state.searchActive = -1;
    results.classList.remove('open');
    results.innerHTML = '';
    return;
  }

  const scored = [];
  for (const [id, node] of state.index) {
    const meta = state.meta.get(id);
    const title = normalize(node.title || '');
    let score = 0;

    if (title === q) score = 120;
    else if (title.startsWith(q)) score = 90;
    else if (title.includes(q)) score = 65;
    if (normalize(node.subtitle || '').includes(q)) score += 28;
    if ((node.tags || []).some((tag) => normalize(tag).includes(q))) score += 22;
    if (normalize(node.summary || '').includes(q)) score += 14;
    if ((state.searchText.get(id) || '').includes(q)) score += 7;
    if (!score) continue;

    score += Math.max(0, 12 - meta.depth * 2);
    scored.push({ id, score });
  }

  scored.sort((a, b) => b.score - a.score || state.meta.get(a.id).depth - state.meta.get(b.id).depth);
  state.results = scored.slice(0, 14).map((item) => item.id);
  state.searchActive = state.results.length ? 0 : -1;

  if (!state.results.length) {
    results.innerHTML = `<div class="search-empty">Aucun résultat pour « ${esc(query.trim())} »</div>`;
    results.classList.add('open');
    return;
  }

  results.innerHTML = state.results.map((id, index) => {
    const node = state.index.get(id);
    const meta = state.meta.get(id);
    const accent = accentColor(meta.accent);
    const path = meta.path.slice(0, -1).map((pid) => state.index.get(pid)?.title).filter(Boolean).join(' / ');
    const text = state.searchText.get(id) || '';
    const pos = text.indexOf(q);
    const rawSnippet = pos >= 0
      ? (plainText(node.summary || node.body || '') || text).slice(0, 120)
      : (node.summary || plainText(node.body || '')).slice(0, 120);
    return `<button class="search-result ${index === state.searchActive ? 'active' : ''}" data-result="${escapeAttr(id)}" role="option" aria-selected="${index === state.searchActive}" style="--accent:${accent}">
      <span class="search-result-icon">${icon(node.icon || 'dot')}</span>
      <span class="search-result-text">
        <span class="search-result-title">${highlightText(node.title, query)}<span class="search-result-path">${esc(path || 'Racine')}</span></span>
        <span class="search-result-snippet">${highlightText(rawSnippet, query)}</span>
      </span>
    </button>`;
  }).join('');

  results.classList.add('open');
}

function highlightText(text = '', query = '') {
  const source = String(text);
  const q = query.trim();
  if (!q) return esc(source);
  const index = normalize(source).indexOf(normalize(q));
  if (index < 0) return esc(source);
  return `${esc(source.slice(0, index))}<mark>${esc(source.slice(index, index + q.length))}</mark>${esc(source.slice(index + q.length))}`;
}

function moveSearchActive(delta) {
  if (!state.results.length) return;
  state.searchActive = (state.searchActive + delta + state.results.length) % state.results.length;
  $$('.search-result').forEach((el, index) => {
    el.classList.toggle('active', index === state.searchActive);
    el.setAttribute('aria-selected', String(index === state.searchActive));
    if (index === state.searchActive) el.scrollIntoView({ block: 'nearest' });
  });
}

function closeSearch() {
  const results = $('#searchResults');
  if (results) results.classList.remove('open');
  state.searchActive = -1;
}

/* ---------- Légende ---------- */
function renderLegend() {
  const panel = $('#legendPanel');
  if (!panel) return;
  const branches = state.data.root.children || [];
  panel.innerHTML = branches.map((branch) => {
    const meta = state.meta.get(branch.id);
    if (!meta) return '';
    return `<button class="legend-item" data-legend="${escapeAttr(branch.id)}" style="--accent:${accentColor(meta.accent)}">
      <span class="legend-dot"></span>${esc(branch.title)}
    </button>`;
  }).join('');
}

/* ---------- Lightbox ---------- */
function openLightbox(src, caption = '') {
  if (lightboxEl) lightboxEl.remove();
  lightboxEl = document.createElement('div');
  lightboxEl.className = 'lightbox';
  lightboxEl.innerHTML = `<img src="${escapeAttr(src)}" alt="${escapeAttr(caption)}"><div class="lightbox-caption">${esc(caption)}</div>`;
  lightboxEl.addEventListener('click', () => { lightboxEl.remove(); lightboxEl = null; });
  document.body.appendChild(lightboxEl);
}

/* ---------- Liens profonds ---------- */
function copyNodeLink(id) {
  const url = new URL(window.location.href);
  url.hash = `node=${encodeURIComponent(id)}`;
  copyText(url.toString()).then((ok) => {
    toast(ok ? 'Lien copié dans le presse-papiers' : 'Copie impossible', ok ? '' : 'error');
  });
}

function handleHash() {
  const match = window.location.hash.match(/^#node=(.+)$/);
  if (!match) return;
  const id = decodeURIComponent(match[1]);
  if (state.index.has(id)) revealNode(id);
}

/* ---------- Modales ---------- */
function openModal(html) {
  const modal = $('#modal');
  const card = $('#modalCard');
  card.innerHTML = html;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  setTimeout(() => {
    const focusable = card.querySelector('input:not([type="file"]), textarea, select, button');
    if (focusable) focusable.focus();
  }, 40);
}

function closeModal() {
  const modal = $('#modal');
  modal.hidden = true;
  $('#modalCard').innerHTML = '';
  document.body.classList.remove('modal-open');
}

function helpHTML() {
  return `<div class="modal-head">
    <div>
      <h2>Mode d’emploi</h2>
      <p>Une carte mentale navigable dans le code source de LUMEN.</p>
    </div>
    <button class="modal-close" data-modal-close aria-label="Fermer">${icon('close')}</button>
  </div>
  <div class="prose">
    <p>Chaque carte représente un module, une méthode, une mécanique ou un asset. Cliquez sur une carte pour ouvrir sa fiche complète : rôle, signature, paramètres, extraits de code, points d’attention et liens.</p>
    <p>Le bouton <strong>Modifier</strong> dans une fiche permet d’éditer le contenu. Les modifications sont conservées dans le navigateur (<code>localStorage</code>) ; pour les rendre permanentes, ouvrez <strong>Données → Télécharger data.js</strong> et remplacez le fichier <code>data.js</code>.</p>
  </div>
  <div class="shortcut-grid" style="margin-top:18px">
    <div>
      <div class="section-head"><span class="eyebrow">Navigation</span></div>
      <div class="shortcut-list">
        <div class="shortcut-row"><kbd>/</kbd><span>Rechercher</span></div>
        <div class="shortcut-row"><kbd>←</kbd><kbd>→</kbd><span>Replier / déplier</span></div>
        <div class="shortcut-row"><kbd>↑</kbd><kbd>↓</kbd><span>Frère précédent / suivant</span></div>
        <div class="shortcut-row"><kbd>Entrée</kbd><span>Ouvrir la fiche</span></div>
        <div class="shortcut-row"><kbd>Espace</kbd><span>Replier / déplier</span></div>
        <div class="shortcut-row"><kbd>F</kbd><span>Ajuster la vue</span></div>
        <div class="shortcut-row"><kbd>+</kbd><kbd>−</kbd><span>Zoomer / dézoomer</span></div>
        <div class="shortcut-row"><kbd>Échap</kbd><span>Fermer</span></div>
      </div>
    </div>
    <div>
      <div class="section-head"><span class="eyebrow">Souris</span></div>
      <div class="shortcut-list">
        <div class="shortcut-row"><kbd>Clic</kbd><span>Ouvrir une fiche</span></div>
        <div class="shortcut-row"><kbd>Molette</kbd><span>Zoomer autour du curseur</span></div>
        <div class="shortcut-row"><kbd>Glisser</kbd><span>Déplacer la carte</span></div>
        <div class="shortcut-row"><kbd>Double-clic</kbd><span>Replier / déplier</span></div>
        <div class="shortcut-row"><kbd>Chevron</kbd><span>Déplier les enfants</span></div>
      </div>
      <div class="section-head" style="margin-top:16px"><span class="eyebrow">Profondeur</span></div>
      <div class="prose" style="font-size:11.5px"><p>Le bouton <strong>Niv. 1 / 2 / 3 / Tout</strong> règle le nombre de niveaux affichés. <strong>Niv. 1</strong> montre la racine et les grandes branches ; <strong>Tout</strong> déplie l’intégralité de la carte.</p></div>
    </div>
  </div>
  <div class="modal-actions">
    <span class="spacer"></span>
    <button class="btn primary" data-modal-close>Compris</button>
  </div>`;
}

function dataModalHTML() {
  return `<div class="modal-head">
    <div>
      <h2>Données de la carte</h2>
      <p>Le contenu complet est un objet JSON unique : <code>root</code> et ses enfants.</p>
    </div>
    <button class="modal-close" data-modal-close aria-label="Fermer">${icon('close')}</button>
  </div>
  <div class="modal-tabs">
    <button class="modal-tab active" data-tab="json">Éditeur JSON</button>
    <button class="modal-tab" data-tab="io">Importer / exporter</button>
    <button class="modal-tab" data-tab="about">À propos</button>
  </div>
  <div class="tab-panel active" data-panel="json">
    <p class="modal-lead">Modifiez la structure, ajoutez des nœuds ou ajustez les textes. Le JSON doit conserver un objet <code>root</code> valide.</p>
    <textarea class="json-editor" id="jsonEditor" spellcheck="false" aria-label="Éditeur JSON de la carte"></textarea>
    <div class="modal-actions">
      <button class="btn primary" data-action="apply-json">${icon('check')}Appliquer</button>
      <button class="btn" data-action="copy-json">${icon('copy')}Copier</button>
      <button class="btn" data-action="download-js">${icon('download')}Télécharger data.js</button>
      <span class="spacer"></span>
      <button class="btn danger" data-action="reset-data">${icon('refresh')}Réinitialiser</button>
    </div>
    <div class="data-status" id="dataStatus"></div>
  </div>
  <div class="tab-panel" data-panel="io">
    <p class="modal-lead">Exportez la carte pour l’archiver, l’imprimer ou la réutiliser ailleurs. L’import accepte un JSON complet ou un fichier <code>data.js</code>.</p>
    <div class="modal-actions" style="border-top:0;padding-top:0;margin-top:0">
      <button class="btn primary" data-action="download-js">${icon('download')}data.js</button>
      <button class="btn" data-action="download-json">${icon('file')}JSON</button>
      <button class="btn" data-action="download-md">${icon('book')}Markdown</button>
      <button class="btn" data-action="import-file">${icon('upload')}Importer un fichier</button>
      <input type="file" id="importFile" accept=".json,.js,.txt" hidden>
    </div>
    <div class="callout info" style="margin-top:16px">
      <span class="callout-icon">${icon('info')}</span>
      <div><strong>Astuce :</strong> le fichier <code>data.js</code> est la source par défaut. Les modifications faites dans l’interface sont stockées dans le navigateur et écrasent temporairement ce fichier. Le bouton <strong>Réinitialiser</strong> revient à <code>data.js</code>.</div>
    </div>
  </div>
  <div class="tab-panel" data-panel="about">
    <div class="prose">
      <p><strong>LUMEN — Carte mentale</strong> est une application HTML autonome : aucune dépendance, aucun serveur, aucun build. Ouvrez simplement <code>index.html</code>.</p>
      <p>Le contenu est dans <code>data.js</code>. L’interface (rendu, recherche, édition, export) est dans <code>app.js</code>. Les styles sont dans <code>styles.css</code>. Les aperçus d’assets sont dans <code>previews/</code>.</p>
      <p>Les données sont structurées en arbre : chaque nœud peut avoir un titre, un sous-titre, une icône, une couleur d’accent, des tags, un résumé, un corps HTML, des méthodes, des exemples de code, des assets, des liens et des enfants.</p>
      <p>Les chemins d’assets sont relatifs au dossier <code>mindmap/</code>. Pour déplacer la carte, conservez l’ensemble du dossier.</p>
    </div>
  </div>`;
}

function openDataModal() {
  openModal(dataModalHTML());
  const editor = $('#jsonEditor');
  if (editor) editor.value = JSON.stringify(state.data, null, 2);
  updateDataStatus();
}

function updateDataStatus() {
  const el = $('#dataStatus');
  if (!el) return;
  const stats = getStats();
  el.innerHTML = `<span class="badge">${stats.nodes} nœuds</span>
    <span class="badge">${stats.methods} méthodes</span>
    <span class="badge">${stats.assets} assets</span>
    <span class="badge ${state.dataIsLocal ? 'gold' : ''}">${state.dataIsLocal ? 'localStorage actif' : 'source data.js'}</span>`;
}

function applyJSONText(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    toast(`JSON invalide : ${error.message}`, 'error');
    return false;
  }
  if (!parsed || typeof parsed !== 'object' || !parsed.root || typeof parsed.root !== 'object') {
    toast('Le JSON doit contenir un objet racine « root ».', 'error');
    return false;
  }
  state.data = parsed;
  state.selected = null;
  buildIndex();
  state.visited = new Set([...state.visited].filter((id) => state.index.has(id)));
  state.collapsed = collapsedForDepth(state.depth);
  saveData();
  saveUI();
  render({ fit: true });
  renderLegend();
  closeDetail();
  closeModal();
  toast('Carte mise à jour');
  return true;
}

function toMarkdown() {
  const lines = [];
  const meta = state.data.meta || {};
  lines.push(`# ${state.data.root.title || 'LUMEN'}`);
  if (state.data.root.subtitle) lines.push('', `> ${state.data.root.subtitle}`);
  if (meta.description) lines.push('', meta.description);
  lines.push('', `_Exportée le ${new Date().toLocaleString('fr-FR')}_`, '');

  const walk = (node, depth) => {
    const hashes = '#'.repeat(Math.min(depth + 1, 6));
    lines.push(`${hashes} ${node.title}`);
    if (node.subtitle) lines.push('', `*${node.subtitle}*`);
    if (node.summary) lines.push('', node.summary);
    if (node.body) lines.push('', plainText(node.body));
    if (node.method?.sig) lines.push('', '```python', node.method.sig, '```');
    if (node.method?.params?.length) {
      lines.push('', '| Paramètre | Type | Description |', '| --- | --- | --- |');
      node.method.params.forEach((p) => lines.push(`| \`${p[0] || ''}\` | ${p[1] || '—'} | ${p[2] || ''} |`));
    }
    if (node.method?.returns) lines.push('', `Retourne : \`${node.method.returns}\``);
    (node.code || []).forEach((block) => {
      lines.push('', `**${block.title || 'Code'}**`, '', `\`\`\`${block.lang || ''}`, block.source || '', '```');
    });
    (node.assets || []).forEach((asset) => {
      lines.push('', `![${asset.caption || ''}](${asset.src})`);
    });
    lines.push('');
    (node.children || []).forEach((child) => walk(child, depth + 1));
  };

  walk(state.data.root, 0);
  return lines.join('\n');
}

function openNodeEditor(id) {
  const node = state.index.get(id);
  if (!node) return;
  editorState = { id, initialAdvanced: JSON.stringify(node, null, 2) };

  const iconOptions = Object.keys(ICONS).map((name) => `<option value="${name}" ${node.icon === name ? 'selected' : ''}>${name}</option>`).join('');
  const accentOptions = Object.keys(PALETTE).map((name) => `<option value="${name}" ${node.accent === name ? 'selected' : ''}>${name}</option>`).join('');

  openModal(`<div class="modal-head">
    <div>
      <h2>Modifier le nœud</h2>
      <p>Les changements sont enregistrés dans le navigateur. Exportez ensuite <code>data.js</code> pour les conserver.</p>
    </div>
    <button class="modal-close" data-modal-close aria-label="Fermer">${icon('close')}</button>
  </div>
  <div class="form-grid">
    <div class="field full"><label for="editTitle">Titre</label><input id="editTitle" value="${escapeAttr(node.title || '')}"></div>
    <div class="field full"><label for="editSubtitle">Sous-titre</label><input id="editSubtitle" value="${escapeAttr(node.subtitle || '')}"></div>
    <div class="field"><label for="editIcon">Icône</label><select id="editIcon">${iconOptions}</select></div>
    <div class="field"><label for="editAccent">Accent</label><select id="editAccent">${accentOptions}</select></div>
    <div class="field full"><label for="editTags">Tags (séparés par des virgules)</label><input id="editTags" value="${escapeAttr((node.tags || []).join(', '))}"></div>
    <div class="field full"><label for="editSummary">Résumé</label><textarea id="editSummary" rows="3">${esc(node.summary || '')}</textarea></div>
    <div class="field full"><label for="editBody">Contenu HTML</label><textarea id="editBody" rows="9" class="mono">${esc(node.body || '')}</textarea></div>
  </div>
  <details style="margin-top:14px">
    <summary style="cursor:pointer;font-size:10px;color:var(--faint);letter-spacing:.08em;text-transform:uppercase">JSON avancé du nœud (méthodes, code, assets, enfants…)</summary>
    <textarea id="editAdvanced" class="json-editor" style="min-height:220px;margin-top:10px">${esc(editorState.initialAdvanced)}</textarea>
  </details>
  <div class="modal-actions">
    <button class="btn" data-action="add-child">${icon('plus')}Ajouter un enfant</button>
    <button class="btn danger" data-action="delete-node" ${node.id === state.data.root.id ? 'disabled' : ''}>${icon('trash')}Supprimer</button>
    <span class="spacer"></span>
    <button class="btn" data-modal-close>Annuler</button>
    <button class="btn primary" data-action="save-node">${icon('check')}Enregistrer</button>
  </div>`);
}

function applyBasicFields(node) {
  const title = $('#editTitle')?.value.trim();
  if (title) node.title = title;
  node.subtitle = $('#editSubtitle')?.value.trim() || '';
  node.icon = $('#editIcon')?.value || node.icon || 'dot';
  node.accent = $('#editAccent')?.value || node.accent;
  node.tags = ($('#editTags')?.value || '').split(',').map((tag) => tag.trim()).filter(Boolean);
  node.summary = $('#editSummary')?.value.trim() || '';
  node.body = $('#editBody')?.value || '';
}

function replaceNode(id, newNode) {
  const meta = state.meta.get(id);
  if (!meta) return false;
  if (!meta.parentId) {
    state.data.root = newNode;
    return true;
  }
  const parent = state.index.get(meta.parentId);
  const index = (parent.children || []).findIndex((child) => child.id === id);
  if (index < 0) return false;
  parent.children[index] = newNode;
  return true;
}

function saveNodeFromEditor() {
  if (!editorState) return;
  const node = state.index.get(editorState.id);
  if (!node) return;

  const advanced = $('#editAdvanced')?.value.trim();
  if (advanced && advanced !== editorState.initialAdvanced) {
    let parsed;
    try {
      parsed = JSON.parse(advanced);
    } catch (error) {
      toast(`JSON avancé invalide : ${error.message}`, 'error');
      return;
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      toast('Le JSON avancé doit décrire un objet nœud.', 'error');
      return;
    }
    if (!parsed.id) parsed.id = node.id;
    if (parsed.id !== node.id) {
      toast('L’identifiant du nœud ne peut pas être modifié ici.', 'error');
      return;
    }
    if (!Array.isArray(parsed.children)) parsed.children = [];
    replaceNode(node.id, parsed);
  } else {
    applyBasicFields(node);
  }

  buildIndex();
  state.visited = new Set([...state.visited].filter((id) => state.index.has(id)));
  state.collapsed = new Set([...state.collapsed].filter((id) => state.index.has(id)));
  saveData();
  saveUI();
  render();
  renderLegend();
  openDetail(editorState.id);
  closeModal();
  toast('Nœud mis à jour');
}

function addChildFromEditor() {
  if (!editorState) return;
  const node = state.index.get(editorState.id);
  if (!node) return;
  applyBasicFields(node);

  const used = new Set(state.index.keys());
  const id = uniqueId(`${node.id}-${slug('nouveau')}`, used);
  node.children = node.children || [];
  node.children.push({
    id,
    title: 'Nouveau nœud',
    subtitle: 'À compléter',
    icon: 'dot',
    accent: node.accent || 'gold',
    tags: [],
    summary: '',
    body: '',
    children: []
  });

  buildIndex();
  saveData();
  render();
  renderLegend();
  closeModal();
  openNodeEditor(id);
  toast('Nœud enfant ajouté');
}

function deleteNodeFromEditor() {
  if (!editorState) return;
  if (editorState.id === state.data.root.id) {
    toast('La racine ne peut pas être supprimée.', 'error');
    return;
  }
  const meta = state.meta.get(editorState.id);
  const node = state.index.get(editorState.id);
  if (!meta || !node) return;
  if (!window.confirm(`Supprimer « ${node.title} » et ses ${meta.descendants} descendant(s) ?`)) return;

  const parent = state.index.get(meta.parentId);
  parent.children = (parent.children || []).filter((child) => child.id !== node.id);
  const parentId = parent.id;

  buildIndex();
  state.visited = new Set([...state.visited].filter((id) => state.index.has(id)));
  state.collapsed = new Set([...state.collapsed].filter((id) => state.index.has(id)));
  saveData();
  saveUI();
  render();
  renderLegend();
  closeModal();
  openDetail(parentId);
  toast('Nœud supprimé');
}

/* ---------- Zoom & gestes ---------- */
function zoomBy(factor) {
  if (state.anim) {
    cancelAnimationFrame(state.anim);
    state.anim = null;
  }
  const stage = $('#stage');
  const mx = stage.clientWidth / 2;
  const my = stage.clientHeight / 2;
  const newZoom = clamp(state.zoom * factor, 0.1, 1.8);
  if (newZoom === state.zoom) return;
  state.panX = mx - (mx - state.panX) * (newZoom / state.zoom);
  state.panY = my - (my - state.panY) * (newZoom / state.zoom);
  state.zoom = newZoom;
  applyTransform();
}

function initStage() {
  const stage = $('#stage');
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    if (event.target.closest('.node, .zoom-controls, .legend, .search-results, .detail, .modal')) return;
    if (state.anim) {
      cancelAnimationFrame(state.anim);
      state.anim = null;
    }
    dragging = true;
    state.didDrag = false;
    startX = event.clientX;
    startY = event.clientY;
    startPanX = state.panX;
    startPanY = state.panY;
    stage.classList.add('dragging');
    try { stage.setPointerCapture(event.pointerId); } catch { /* ignore */ }
  });

  stage.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) state.didDrag = true;
    state.panX = startPanX + dx;
    state.panY = startPanY + dy;
    applyTransform();
  });

  const stop = (event) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('dragging');
    try { stage.releasePointerCapture(event.pointerId); } catch { /* ignore */ }
  };
  stage.addEventListener('pointerup', stop);
  stage.addEventListener('pointercancel', stop);

  stage.addEventListener('click', (event) => {
    if (state.didDrag) {
      event.stopPropagation();
      state.didDrag = false;
    }
  }, true);

  stage.addEventListener('wheel', (event) => {
    event.preventDefault();
    if (state.anim) {
      cancelAnimationFrame(state.anim);
      state.anim = null;
    }
    const rect = stage.getBoundingClientRect();
    const mx = event.clientX - rect.left;
    const my = event.clientY - rect.top;
    const factor = Math.exp(-event.deltaY * 0.0014);
    const newZoom = clamp(state.zoom * factor, 0.1, 1.8);
    if (newZoom === state.zoom) return;
    state.panX = mx - (mx - state.panX) * (newZoom / state.zoom);
    state.panY = my - (my - state.panY) * (newZoom / state.zoom);
    state.zoom = newZoom;
    applyTransform();
  }, { passive: false });

  ['pointerdown', 'wheel'].forEach((type) => {
    stage.addEventListener(type, () => $('#stageHint')?.classList.add('hide'), { once: true, passive: true });
  });
}

function switchTab(name) {
  $$('.modal-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === name));
  $$('.tab-panel').forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === name));
  updateDataStatus();
}

function handleModalAction(action) {
  switch (action) {
    case 'apply-json': {
      const editor = $('#jsonEditor');
      if (editor) applyJSONText(editor.value);
      break;
    }
    case 'copy-json': {
      const editor = $('#jsonEditor');
      if (editor) copyText(editor.value).then((ok) => toast(ok ? 'JSON copié' : 'Copie impossible', ok ? '' : 'error'));
      break;
    }
    case 'download-js': {
      download('data.js', `window.LUMEN_MINDMAP = ${JSON.stringify(state.data, null, 2)};\n`, 'text/javascript;charset=utf-8');
      toast('data.js téléchargé');
      break;
    }
    case 'download-json': {
      download('lumen-mindmap.json', JSON.stringify(state.data, null, 2), 'application/json;charset=utf-8');
      toast('JSON téléchargé');
      break;
    }
    case 'download-md': {
      download('lumen-mindmap.md', toMarkdown(), 'text/markdown;charset=utf-8');
      toast('Markdown téléchargé');
      break;
    }
    case 'import-file': {
      $('#importFile')?.click();
      break;
    }
    case 'reset-data': {
      if (!window.confirm('Revenir aux données du fichier data.js ? Les modifications locales seront perdues.')) return;
      localStorage.removeItem(KEY_DATA);
      state.data = deepClone(state.original);
      state.dataIsLocal = false;
      state.selected = null;
      state.visited = new Set();
      buildIndex();
      state.collapsed = collapsedForDepth(state.depth);
      saveUI();
      render({ fit: true });
      renderLegend();
      closeDetail();
      closeModal();
      toast('Données réinitialisées depuis data.js');
      break;
    }
    case 'save-node':
      saveNodeFromEditor();
      break;
    case 'add-child':
      addChildFromEditor();
      break;
    case 'delete-node':
      deleteNodeFromEditor();
      break;
    case 'cancel':
      closeModal();
      break;
    default:
      break;
  }
}

/* ---------- Événements ---------- */
function bindEvents() {
  initStage();

  $('#nodes').addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      event.stopPropagation();
      toggleNode(toggle.dataset.toggle);
      return;
    }
    const card = event.target.closest('.node');
    if (card) {
      if (state.didDrag) return;
      selectNode(card.dataset.id, { open: true, center: true });
    }
  });

  $('#nodes').addEventListener('dblclick', (event) => {
    const card = event.target.closest('.node');
    if (card && !event.target.closest('[data-toggle]')) toggleNode(card.dataset.id);
  });

  $('#detailInner').addEventListener('click', (event) => {
    const open = event.target.closest('[data-open]');
    if (open) { openDetail(open.dataset.open, { center: true }); return; }

    const close = event.target.closest('[data-close-detail]');
    if (close) { closeDetail(); return; }

    const edit = event.target.closest('[data-edit-node]');
    if (edit) { openNodeEditor(edit.dataset.editNode); return; }

    const read = event.target.closest('[data-toggle-read]');
    if (read) { toggleVisited(read.dataset.toggleRead); return; }

    const link = event.target.closest('[data-copy-link]');
    if (link) { copyNodeLink(link.dataset.copyLink); return; }

    const center = event.target.closest('[data-center-node]');
    if (center) { centerOnNode(center.dataset.centerNode); return; }

    const copy = event.target.closest('[data-copy-code]');
    if (copy) {
      const source = state.codeStore.get(copy.dataset.copyCode) || '';
      copyText(source).then((ok) => toast(ok ? 'Code copié' : 'Copie impossible', ok ? '' : 'error'));
      return;
    }

    const image = event.target.closest('[data-lightbox]');
    if (image) { openLightbox(image.dataset.lightbox, image.dataset.caption || ''); }
  });

  $('#modalCard').addEventListener('click', (event) => {
    const close = event.target.closest('[data-modal-close]');
    if (close) { closeModal(); return; }

    const tab = event.target.closest('[data-tab]');
    if (tab) { switchTab(tab.dataset.tab); return; }

    const action = event.target.closest('[data-action]');
    if (action) { handleModalAction(action.dataset.action); }
  });

  $('#modalCard').addEventListener('change', (event) => {
    if (event.target.id !== 'importFile') return;
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      let parsed = null;
      try {
        parsed = JSON.parse(text);
      } catch {
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');
        if (start >= 0 && end > start) {
          try { parsed = JSON.parse(text.slice(start, end + 1)); } catch { parsed = null; }
        }
      }
      if (!parsed) {
        toast('Fichier illisible : JSON attendu.', 'error');
        return;
      }
      applyJSONText(JSON.stringify(parsed));
    };
    reader.readAsText(file);
    event.target.value = '';
  });

  const searchInput = $('#searchInput');
  searchInput.addEventListener('input', debounce(() => runSearch(searchInput.value), 110));
  searchInput.addEventListener('focus', () => {
    if (searchInput.value.trim().length >= 2) runSearch(searchInput.value);
  });
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveSearchActive(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveSearchActive(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const id = state.results[state.searchActive];
      if (id) revealNode(id);
      searchInput.value = '';
      closeSearch();
      searchInput.blur();
    } else if (event.key === 'Escape') {
      closeSearch();
      searchInput.blur();
    }
  });

  $('#searchResults').addEventListener('click', (event) => {
    const result = event.target.closest('[data-result]');
    if (!result) return;
    revealNode(result.dataset.result);
    searchInput.value = '';
    closeSearch();
    searchInput.blur();
  });

  document.addEventListener('click', (event) => {
    if (!$('#searchShell').contains(event.target)) closeSearch();
  });

  $('#legendToggle').addEventListener('click', () => {
    const legend = $('#legend');
    legend.classList.toggle('open');
    $('#legendToggle').setAttribute('aria-expanded', String(legend.classList.contains('open')));
  });

  $('#legendPanel').addEventListener('click', (event) => {
    const item = event.target.closest('[data-legend]');
    if (item) revealNode(item.dataset.legend);
  });

  $('#zoomIn').addEventListener('click', () => zoomBy(1.2));
  $('#zoomOut').addEventListener('click', () => zoomBy(1 / 1.2));
  $('#zoomFit').addEventListener('click', () => fitView());
  $('#btnDepth').addEventListener('click', cycleDepth);
  $('#btnTheme').addEventListener('click', toggleTheme);
  $('#btnData').addEventListener('click', openDataModal);
  $('#btnHelp').addEventListener('click', () => openModal(helpHTML()));
  $('#btnShortcuts').addEventListener('click', () => openModal(helpHTML()));
  $('#scrim').addEventListener('click', closeDetail);
  $('#modal').addEventListener('click', (event) => {
    if (event.target === $('#modal')) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    const tag = (event.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable;

    if (event.key === 'Escape') {
      if (!$('#modal').hidden) { closeModal(); return; }
      if (lightboxEl) { lightboxEl.remove(); lightboxEl = null; return; }
      if ($('#searchResults').classList.contains('open')) { closeSearch(); return; }
      if (document.body.classList.contains('detail-open')) { closeDetail(); return; }
    }

    if (typing || !$('#modal').hidden) return;

    if (event.key === '/') {
      event.preventDefault();
      searchInput.focus();
    } else if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      fitView();
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      zoomBy(1.2);
    } else if (event.key === '-') {
      event.preventDefault();
      zoomBy(1 / 1.2);
    } else if (event.key === '0') {
      event.preventDefault();
      fitView();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      navigate('up');
      ensureSelectedVisible();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      navigate('down');
      ensureSelectedVisible();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      navigate('left');
      ensureSelectedVisible();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      navigate('right');
      ensureSelectedVisible();
    } else if (event.key === 'Enter') {
      if (state.selected) {
        event.preventDefault();
        openDetail(state.selected, { center: true });
      }
    } else if (event.key === ' ') {
      if (state.selected) {
        event.preventDefault();
        toggleNode(state.selected);
      }
    } else if (event.key === 'e' || event.key === 'E') {
      if (state.selected) expandNode(state.selected);
    } else if (event.key === 'c' || event.key === 'C') {
      if (state.selected) collapseNode(state.selected);
    } else if (event.key === '?') {
      openModal(helpHTML());
    }
  });

  window.addEventListener('resize', debounce(() => {
    if (state.data) fitView(false);
  }, 220));

  window.addEventListener('hashchange', handleHash);
}

/* ---------- Démarrage ---------- */
function boot() {
  const original = window.LUMEN_MINDMAP;
  if (!original || !original.root) {
    const empty = $('#emptyState');
    if (empty) empty.hidden = false;
    return;
  }

  state.original = deepClone(original);
  const stored = readJSON(localStorage.getItem(KEY_DATA));
  if (stored && stored.root) {
    state.data = stored;
    state.dataIsLocal = true;
  } else {
    state.data = deepClone(original);
  }

  const ui = readJSON(localStorage.getItem(KEY_UI)) || {};
  state.theme = ui.theme === 'light' ? 'light' : 'dark';
  state.visited = new Set(Array.isArray(ui.visited) ? ui.visited : []);
  state.depth = [1, 2, 3, 99].includes(ui.depth) ? ui.depth : 1;
  document.documentElement.dataset.theme = state.theme;

  buildIndex();
  state.visited = new Set([...state.visited].filter((id) => state.index.has(id)));
  state.collapsed = Array.isArray(ui.collapsed)
    ? new Set(ui.collapsed.filter((id) => state.index.has(id)))
    : collapsedForDepth(state.depth);

  updateThemeIcon();
  updateDepthLabel();
  render({ fit: true, animateFit: false });
  renderLegend();
  updateStats();
  bindEvents();

  setTimeout(() => $('#stageHint')?.classList.add('hide'), 9000);
  if (window.location.hash) handleHash();
}

boot();




