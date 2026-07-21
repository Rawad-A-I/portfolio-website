// Penpot MCP execute_code — Step 2: Components + Desktop/Mobile Frames
// Owner: Rawad Abou Ibrahim | Stack: Next.js 16 / React 19 / Tailwind 4

const C = {
  parchment: '#F7F0E3',
  parchmentLight: '#FAF8F4',
  ink: '#2E1F10',
  inkMuted: '#5C4A38',
  clay: '#C4683A',
  gold: '#D4A853',
  libraryNavy: '#12101A',
  libraryPurple: '#1A1528',
  lumosBlue: '#6C8CFF',
  cream: '#FDF9F2',
  white: '#FFFFFF',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const getFont = (name, weight) => {
  const font = penpot.fonts.findByName(name);
  if (!font) return null;
  const variant = font.variants.find((v) => v.fontWeight === String(weight)) || font.variants[0];
  return { font, variant };
};

const makeText = (parent, name, content, family, weight, size, color, opts = {}) => {
  const t = penpot.createText(content);
  t.name = name;
  const f = getFont(family, weight);
  if (f) f.font.applyToText(t, f.variant);
  t.fontSize = String(size);
  t.fills = [{ fillColor: color, fillOpacity: 1 }];
  t.growType = opts.growType || 'auto-width';
  if (opts.align) t.align = opts.align;
  if (opts.lineHeight) t.lineHeight = opts.lineHeight;
  if (opts.letterSpacing) t.letterSpacing = opts.letterSpacing;
  parent.appendChild(t);
  if (opts.x !== undefined) penpotUtils.setParentXY(t, opts.x, opts.y ?? 0);
  return t;
};

const makeRect = (parent, name, w, h, fill, opts = {}) => {
  const r = penpot.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.fills = fill ? [{ fillColor: fill, fillOpacity: opts.fillOpacity ?? 1 }] : [];
  if (opts.radius) r.borderRadius = opts.radius;
  if (opts.stroke) {
    r.strokes = [{ strokeColor: opts.stroke, strokeWidth: opts.strokeWidth || 1, strokeOpacity: opts.strokeOpacity ?? 1 }];
  }
  if (opts.shadow) r.shadows = opts.shadow;
  if (opts.opacity !== undefined) r.opacity = opts.opacity;
  parent.appendChild(r);
  if (opts.x !== undefined) penpotUtils.setParentXY(r, opts.x, opts.y ?? 0);
  return r;
};

const makeBoard = (parent, name, w, h, fill, opts = {}) => {
  const b = penpot.createBoard();
  b.name = name;
  b.resize(w, h);
  b.fills = fill ? [{ fillColor: fill, fillOpacity: 1 }] : [];
  if (opts.radius) b.borderRadius = opts.radius;
  if (opts.clip !== undefined) b.clipContent = opts.clip;
  (parent || penpot.root).appendChild(b);
  if (opts.x !== undefined) penpotUtils.setParentXY(b, opts.x, opts.y ?? 0);
  return b;
};

const addFlex = (board, dir = 'column', gap = 0, padding = 0) => {
  penpotUtils.addFlexLayout(board, dir);
  board.flex.rowGap = gap;
  board.flex.columnGap = gap;
  board.flex.topPadding = padding;
  board.flex.rightPadding = padding;
  board.flex.bottomPadding = padding;
  board.flex.leftPadding = padding;
  return board.flex;
};

// --- CONSTELLATION DOTS (decorative) ---
const addConstellation = (parent, w, h, count = 24) => {
  const g = penpot.createBoard();
  g.name = 'Constellation Pattern';
  g.resize(w, h);
  g.fills = [];
  parent.appendChild(g);
  penpotUtils.setParentXY(g, 0, 0);
  g.layoutChild = { absolute: true };
  for (let i = 0; i < count; i++) {
    const dot = penpot.createEllipse();
    dot.name = `star-${i}`;
    dot.resize(3, 3);
    dot.fills = [{ fillColor: C.gold, fillOpacity: 0.15 + (i % 3) * 0.1 }];
    g.appendChild(dot);
    penpotUtils.setParentXY(dot, (i * 47 + 13) % (w - 6), (i * 31 + 7) % (h - 6));
    dot.layoutChild = { absolute: true };
  }
  return g;
};

// --- VIGNETTE ---
const addVignette = (parent, w, h) => {
  const v = makeRect(parent, 'Vignette Edge', w, h, C.ink, { fillOpacity: 0.04, x: 0, y: 0 });
  v.layoutChild = { absolute: true };
  return v;
};

// --- BUTTON COMPONENT (state boards; variant API unreliable in MCP) ---
const createButtonComponents = () => {
  const states = [
    { state: 'Default', shadow: null, stroke: null, y: 0 },
    { state: 'Hover', shadow: [{ type: 'drop-shadow', offsetX: 0, offsetY: 4, blur: 16, spread: 0, color: C.gold, opacity: 0.45 }], stroke: C.gold, y: -2 },
    { state: 'Focus', shadow: [{ type: 'drop-shadow', offsetX: 0, offsetY: 0, blur: 8, spread: 2, color: C.lumosBlue, opacity: 0.6 }], stroke: C.lumosBlue, y: 0 },
    { state: 'Active', shadow: null, stroke: C.gold, y: 1, fill: '#A85532' },
  ];

  const group = makeBoard(null, 'Component/Button/Primary', 720, 80, null);
  addFlex(group, 'row', 16, 0);
  group.flex.alignItems = 'center';

  const boards = states.map((s) => {
    const btn = makeBoard(group, `Button/Primary/${s.state}`, 160, 48, s.fill || C.clay, { radius: 12 });
    if (s.stroke) btn.strokes = [{ strokeColor: s.stroke, strokeWidth: 2, strokeOpacity: 1 }];
    if (s.shadow) btn.shadows = s.shadow;
    addFlex(btn, 'row', 0, 0);
    btn.flex.alignItems = 'center';
    btn.flex.justifyContent = 'center';
    makeText(btn, 'Label', 'View Work', 'DM Sans', 600, 15, C.cream);
    penpotUtils.setParentXY(btn, 0, s.y);
    return btn;
  });

  try {
    const comp = penpot.library.local.createComponent([boards[0]]);
    comp.name = 'Button/Primary';
  } catch (e) { /* may already exist */ }

  return group;
};

// --- PROJECT CARD COMPONENT ---
const createProjectCardComponents = () => {
  const states = [
    { state: 'Default', y: 0, glow: null, shimmer: 0 },
    { state: 'Hover', y: -8, glow: [{ type: 'drop-shadow', offsetX: 0, offsetY: 12, blur: 32, spread: 0, color: C.lumosBlue, opacity: 0.25 }], shimmer: 0.3 },
  ];

  const group = makeBoard(null, 'Component/Card/Project', 820, 300, null);
  addFlex(group, 'row', 24, 0);
  group.flex.alignItems = 'flex-start';

  const boards = states.map((s) => {
    const card = makeBoard(group, `Card/Project/${s.state}`, 380, 280, C.libraryPurple, { radius: 16 });
    if (s.glow) card.shadows = s.glow;
    card.strokes = [{ strokeColor: C.lumosBlue, strokeWidth: 1, strokeOpacity: s.state === 'Hover' ? 0.5 : 0.15 }];
    penpotUtils.setParentXY(card, 0, s.y);

    const thumb = makeRect(card, 'Thumbnail', 380, 140, C.libraryNavy, { radius: 0 });
    thumb.layoutChild = { absolute: true };
    penpotUtils.setParentXY(thumb, 0, 0);
    thumb.borderRadiusTopLeft = 16;
    thumb.borderRadiusTopRight = 16;

    if (s.shimmer > 0) {
      const shimmer = makeRect(card, 'Shimmer Overlay', 120, 280, C.gold, { fillOpacity: s.shimmer, x: 200, y: 0 });
      shimmer.layoutChild = { absolute: true };
      shimmer.opacity = 0.2;
    }

    addFlex(card, 'column', 12, 20);
    card.flex.topPadding = 156;
    makeText(card, 'Title', 'MakerMargin', 'Fraunces', 600, 22, C.cream);
    makeText(card, 'Description', 'Offline-first invoice management for makers', 'DM Sans', 400, 14, '#9CA3AF');
    const badgeRow = makeBoard(card, 'Badges', 340, 28, null);
    addFlex(badgeRow, 'row', 8, 0);
    ['Next.js', 'IndexedDB'].forEach((tag) => {
      const badge = makeBoard(badgeRow, `Badge/${tag}`, 0, 24, C.libraryNavy, { radius: 6 });
      badge.flex = badge.addFlexLayout();
      badge.flex.dir = 'row';
      badge.flex.leftPadding = 10;
      badge.flex.rightPadding = 10;
      badge.flex.alignItems = 'center';
      badge.flex.verticalSizing = 'auto';
      badge.flex.horizontalSizing = 'auto';
      makeText(badge, 'Text', tag, 'Geist Mono', 400, 11, C.lumosBlue);
    });

    return card;
  });

  try {
    const comp = penpot.library.local.createComponent([boards[0]]);
    comp.name = 'Card/Project';
  } catch (e) { /* may already exist */ }

  return group;
};

// --- NAV LINK ANNOTATION BOARD ---
const createNavAnnotation = () => {
  const ann = makeBoard(null, 'Annotation/Nav-Underline-Animation', 400, 120, C.parchmentLight, { radius: 8 });
  ann.strokes = [{ strokeColor: C.gold, strokeWidth: 1, strokeOpacity: 0.4 }];
  addFlex(ann, 'column', 8, 16);
  makeText(ann, 'Title', '↳ Nav underline animation', 'Geist Mono', 500, 12, C.clay);
  makeText(ann, 'Spec', 'On hover: 200ms ease, gold gradient underline grows L→R + 2px sparkle dot at end. Active: full width clay underline.', 'DM Sans', 400, 12, C.inkMuted, { growType: 'auto-height' });
  const demo = makeBoard(ann, 'Demo', 200, 32, null);
  addFlex(demo, 'column', 4, 0);
  makeText(demo, 'Link', 'Projects', 'DM Sans', 500, 16, C.ink);
  makeRect(demo, 'Underline Hover', 80, 2, C.gold, { radius: 1 });
  return ann;
};

// --- SECTION BUILDERS ---
const buildHeader = (parent, width, isMobile) => {
  const header = makeBoard(parent, 'Section/Header', width, isMobile ? 64 : 72, C.parchment, {});
  header.strokes = [{ strokeColor: C.ink, strokeWidth: 0, strokeOpacity: 0 }];
  addFlex(header, 'row', 0, isMobile ? 16 : 48);
  header.flex.alignItems = 'center';
  header.flex.justifyContent = 'space-between';

  const logo = makeBoard(header, 'Logo', 0, 40, null);
  addFlex(logo, 'row', 8, 0);
  logo.flex.alignItems = 'center';
  const mark = makeRect(logo, 'Mark', 32, 32, C.clay, { radius: 8 });
  mark.strokes = [{ strokeColor: C.gold, strokeWidth: 1, strokeOpacity: 0.6 }];
  makeText(logo, 'Name', isMobile ? 'RA' : 'Rawad Abou Ibrahim', 'Fraunces', 600, isMobile ? 16 : 18, C.ink);

  if (!isMobile) {
    const nav = makeBoard(header, 'Nav', 400, 40, null);
    addFlex(nav, 'row', 32, 0);
    nav.flex.alignItems = 'center';
    ['About', 'Projects', 'Skills', 'Contact'].forEach((item, i) => {
      const link = makeBoard(nav, `Nav/${item}`, 0, 24, null);
      addFlex(link, 'column', 4, 0);
      makeText(link, 'Label', item, 'DM Sans', i === 1 ? 600 : 400, 15, i === 1 ? C.clay : C.inkMuted);
      if (i === 1) makeRect(link, 'Active Underline', 60, 2, C.clay, { radius: 1 });
    });
  } else {
    const menu = makeRect(header, 'Menu Icon', 24, 24, null);
    menu.strokes = [{ strokeColor: C.ink, strokeWidth: 2, strokeOpacity: 1 }];
    menu.borderRadius = 4;
  }
  return header;
};

const buildHero = (parent, width, isMobile) => {
  const hero = makeBoard(parent, 'Section/Hero', width, isMobile ? 520 : 640, C.parchment, {});
  addFlex(hero, 'column', isMobile ? 24 : 32, isMobile ? 24 : 80);
  hero.flex.alignItems = isMobile ? 'center' : 'flex-start';

  addConstellation(hero, width, isMobile ? 520 : 640, isMobile ? 16 : 32);
  addVignette(hero, width, isMobile ? 520 : 640);

  const eyebrow = makeBoard(hero, 'Eyebrow', 0, 28, C.parchmentLight, { radius: 14 });
  eyebrow.strokes = [{ strokeColor: C.gold, strokeWidth: 1, strokeOpacity: 0.5 }];
  addFlex(eyebrow, 'row', 8, 8);
  eyebrow.flex.leftPadding = 16;
  eyebrow.flex.rightPadding = 16;
  eyebrow.flex.alignItems = 'center';
  makeText(eyebrow, 'Text', '✦ Software Engineer · Beirut, Lebanon', 'Geist Mono', 400, 12, C.inkMuted);

  makeText(hero, 'Headline', isMobile ? 'Crafting digital\nexperiences with\nquiet magic.' : 'Crafting digital experiences\nwith quiet magic.', 'Fraunces', 600, isMobile ? 36 : 56, C.ink, { align: isMobile ? 'center' : 'left', lineHeight: '1.1', growType: 'auto-height' });
  makeText(hero, 'Subhead', 'Full-stack engineer building thoughtful tools — from offline-first apps to Shopify themes. Professional craft, enchanted attention to detail.', 'DM Sans', 400, isMobile ? 16 : 18, C.inkMuted, { align: isMobile ? 'center' : 'left', growType: 'auto-height', lineHeight: '1.6' });

  const ctaRow = makeBoard(hero, 'CTA Row', 0, 48, null);
  addFlex(ctaRow, isMobile ? 'column' : 'row', 16, 0);
  ctaRow.flex.alignItems = 'center';

  const primary = makeBoard(ctaRow, 'CTA/Primary', 180, 48, C.clay, { radius: 12 });
  primary.shadows = [{ type: 'drop-shadow', offsetX: 0, offsetY: 4, blur: 12, spread: 0, color: C.gold, opacity: 0.35 }];
  addFlex(primary, 'row', 0, 0);
  primary.flex.alignItems = 'center';
  primary.flex.justifyContent = 'center';
  makeText(primary, 'Label', 'View Projects', 'DM Sans', 600, 15, C.cream);

  const secondary = makeBoard(ctaRow, 'CTA/Secondary', 160, 48, null, { radius: 12 });
  secondary.strokes = [{ strokeColor: C.ink, strokeWidth: 1.5, strokeOpacity: 0.3 }];
  addFlex(secondary, 'row', 0, 0);
  secondary.flex.alignItems = 'center';
  secondary.flex.justifyContent = 'center';
  makeText(secondary, 'Label', 'Get in Touch', 'DM Sans', 500, 15, C.ink);

  const particleNote = makeBoard(hero, 'Annotation/Hero-Particles', isMobile ? 300 : 420, 48, C.parchmentLight, { radius: 8 });
  particleNote.strokes = [{ strokeColor: C.lumosBlue, strokeWidth: 1, strokeOpacity: 0.3 }];
  addFlex(particleNote, 'column', 4, 10);
  particleNote.flex.leftPadding = 12;
  makeText(particleNote, 'Note', '↳ Interactive: subtle floating gold particles + scroll-reveal fade-up (stagger 80ms)', 'Geist Mono', 400, 11, C.lumosBlue, { growType: 'auto-height' });

  return hero;
};

const buildAbout = (parent, width, isMobile) => {
  const about = makeBoard(parent, 'Section/About', width, isMobile ? 400 : 360, C.parchmentLight, {});
  addFlex(about, 'column', 24, isMobile ? 24 : 80);
  makeText(about, 'Section Label', 'About', 'Geist Mono', 500, 13, C.clay);
  makeText(about, 'Title', 'Engineer with an archivist\'s care.', 'Fraunces', 600, isMobile ? 28 : 36, C.ink, { growType: 'auto-height' });
  makeText(about, 'Body', 'Based in Hamra, Beirut. I build reliable full-stack applications with React, Next.js, and pragmatic backend tooling. I care about offline resilience, accessible UI, and code that reads like well-kept notes.', 'DM Sans', 400, isMobile ? 15 : 17, C.inkMuted, { growType: 'auto-height', lineHeight: '1.7' });
  return about;
};

const PROJECTS = [
  { title: 'MakerMargin', desc: 'Offline-first invoice management for makers', tags: ['Next.js', 'IndexedDB'] },
  { title: 'Fawtir', desc: 'Invoice workflow tooling with structured data flows', tags: ['React', 'API'] },
  { title: 'Local Kanban', desc: 'Browser-based task board with local persistence', tags: ['React', 'Storage'] },
  { title: 'Reddit Alternative', desc: 'Community platform prototype (deploy offline)', tags: ['Full-stack', 'Auth'], noLink: true },
  { title: 'A2Z Shopify Theme', desc: 'Custom storefront theme with modular sections', tags: ['Liquid', 'Shopify'] },
  { title: 'Budgeter 101', desc: 'Personal finance tracker with clear categorization', tags: ['React', 'Charts'] },
];

const buildProjects = (parent, width, isMobile) => {
  const section = makeBoard(parent, 'Section/Projects', width, isMobile ? 1100 : 720, C.libraryNavy, {});
  addConstellation(section, width, isMobile ? 1100 : 720, 20);
  addFlex(section, 'column', 32, isMobile ? 24 : 80);

  const header = makeBoard(section, 'Header', width - (isMobile ? 48 : 160), 80, null);
  addFlex(header, 'column', 8, 0);
  makeText(header, 'Label', 'Featured Work', 'Geist Mono', 500, 13, C.lumosBlue);
  makeText(header, 'Title', 'Projects from the workshop', 'Fraunces', 600, isMobile ? 28 : 40, C.cream, { growType: 'auto-height' });
  makeText(header, 'Subtitle', 'Six selected builds — dark band = technical depth', 'DM Sans', 400, 16, '#9CA3AF');

  const grid = makeBoard(section, 'Project Grid', width - (isMobile ? 48 : 160), 0, null);
  if (isMobile) {
    addFlex(grid, 'column', 24, 0);
  } else {
    penpotUtils.addFlexLayout(grid, 'row');
    grid.flex.rowGap = 24;
    grid.flex.columnGap = 24;
    grid.flex.wrap = 'wrap';
  }

  PROJECTS.forEach((p, i) => {
    const card = makeBoard(grid, `Project/${p.title}`, isMobile ? width - 48 : 380, 260, C.libraryPurple, { radius: 16 });
    card.strokes = [{ strokeColor: C.lumosBlue, strokeWidth: 1, strokeOpacity: 0.15 }];
    card.layoutChild = { horizontalSizing: isMobile ? 'fill' : 'fix' };

    const thumb = makeRect(card, 'Thumbnail', isMobile ? width - 48 : 380, 120, '#0F1117', {});
    thumb.layoutChild = { absolute: true };
    penpotUtils.setParentXY(thumb, 0, 0);
    thumb.borderRadiusTopLeft = 16;
    thumb.borderRadiusTopRight = 16;

    addFlex(card, 'column', 10, 20);
    card.flex.topPadding = 132;
    makeText(card, 'Title', p.title, 'Fraunces', 600, 20, C.cream);
    makeText(card, 'Desc', p.desc, 'DM Sans', 400, 14, '#9CA3AF', { growType: 'auto-height' });
    const badges = makeBoard(card, 'Tags', 300, 24, null);
    addFlex(badges, 'row', 8, 0);
    p.tags.forEach((tag) => {
      const b = makeBoard(badges, tag, 0, 22, C.libraryNavy, { radius: 4 });
      b.addFlexLayout();
      b.flex.dir = 'row';
      b.flex.leftPadding = 8;
      b.flex.rightPadding = 8;
      b.flex.alignItems = 'center';
      b.flex.verticalSizing = 'auto';
      b.flex.horizontalSizing = 'auto';
      makeText(b, 'T', tag, 'Geist Mono', 400, 10, C.lumosBlue);
    });
    if (p.noLink) {
      makeText(card, 'Note', '↳ No live link (deploy 404)', 'Geist Mono', 400, 10, C.gold);
    }
  });

  const hoverAnn = makeBoard(section, 'Annotation/Card-Hover', 360, 56, C.libraryPurple, { radius: 8 });
  hoverAnn.strokes = [{ strokeColor: C.lumosBlue, strokeWidth: 1, strokeOpacity: 0.4 }];
  addFlex(hoverAnn, 'column', 4, 10);
  hoverAnn.flex.leftPadding = 12;
  makeText(hoverAnn, 'Spec', '↳ Hover: translateY(-8px), lumos border glow, gold shimmer sweep L→R 600ms', 'Geist Mono', 400, 11, C.lumosBlue, { growType: 'auto-height' });

  return section;
};

const buildSkills = (parent, width, isMobile) => {
  const section = makeBoard(parent, 'Section/Skills', width, isMobile ? 500 : 400, C.parchment, {});
  addFlex(section, 'column', 24, isMobile ? 24 : 80);
  makeText(section, 'Label', 'Skills & Tools', 'Geist Mono', 500, 13, C.clay);
  makeText(section, 'Title', 'The spellbook', 'Fraunces', 600, isMobile ? 28 : 36, C.ink);

  const groups = [
    { name: 'Frontend', items: ['React 19', 'Next.js 16', 'Tailwind 4', 'TypeScript'] },
    { name: 'Backend', items: ['Node.js', 'REST APIs', 'PostgreSQL', 'Validation'] },
    { name: 'Craft', items: ['Shopify Liquid', 'IndexedDB', 'Accessibility', 'Testing'] },
  ];

  const grid = makeBoard(section, 'Skill Grid', width - (isMobile ? 48 : 160), 200, null);
  addFlex(grid, isMobile ? 'column' : 'row', 24, 0);
  groups.forEach((g) => {
    const col = makeBoard(grid, `Group/${g.name}`, isMobile ? width - 48 : 360, 180, C.parchmentLight, { radius: 12 });
    col.strokes = [{ strokeColor: C.gold, strokeWidth: 1, strokeOpacity: 0.25 }];
    addFlex(col, 'column', 12, 20);
    makeText(col, 'Name', g.name, 'Fraunces', 600, 18, C.ink);
    const items = makeBoard(col, 'Items', 300, 100, null);
    addFlex(items, 'row', 8, 0);
    items.flex.wrap = 'wrap';
    g.items.forEach((item) => {
      const chip = makeBoard(items, item, 0, 28, C.cream, { radius: 6 });
      chip.strokes = [{ strokeColor: C.ink, strokeWidth: 1, strokeOpacity: 0.1 }];
      chip.addFlexLayout();
      chip.flex.dir = 'row';
      chip.flex.leftPadding = 12;
      chip.flex.rightPadding = 12;
      chip.flex.alignItems = 'center';
      chip.flex.verticalSizing = 'auto';
      chip.flex.horizontalSizing = 'auto';
      makeText(chip, 'T', item, 'Geist Mono', 400, 12, C.inkMuted);
    });
  });
  return section;
};

const buildContact = (parent, width, isMobile) => {
  const section = makeBoard(parent, 'Section/Contact', width, isMobile ? 520 : 440, C.parchmentLight, {});
  addFlex(section, 'column', 24, isMobile ? 24 : 80);
  makeText(section, 'Label', 'Contact', 'Geist Mono', 500, 13, C.clay);
  makeText(section, 'Title', 'Send an owl — or an email.', 'Fraunces', 600, isMobile ? 28 : 36, C.ink, { growType: 'auto-height' });

  const form = makeBoard(section, 'Form', isMobile ? width - 48 : 600, 280, C.cream, { radius: 16 });
  form.strokes = [{ strokeColor: C.gold, strokeWidth: 1, strokeOpacity: 0.3 }];
  addFlex(form, 'column', 16, 24);

  ['Name', 'Email', 'Message'].forEach((field) => {
    const row = makeBoard(form, `Field/${field}`, 552, field === 'Message' ? 100 : 48, null);
    addFlex(row, 'column', 6, 0);
    makeText(row, 'Label', field, 'DM Sans', 500, 13, C.inkMuted);
    const input = makeRect(row, 'Input', 552, field === 'Message' ? 80 : 44, C.white, { radius: 8, stroke: '#E5DED3', strokeWidth: 1 });
    if (field === 'Email') {
      input.strokes = [{ strokeColor: C.lumosBlue, strokeWidth: 2, strokeOpacity: 0.7 }];
      input.shadows = [{ type: 'drop-shadow', offsetX: 0, offsetY: 0, blur: 8, spread: 0, color: C.lumosBlue, opacity: 0.3 }];
    }
  });

  const focusAnn = makeBoard(section, 'Annotation/Form-Focus', 340, 48, C.parchment, { radius: 8 });
  focusAnn.strokes = [{ strokeColor: C.lumosBlue, strokeWidth: 1, strokeOpacity: 0.4 }];
  addFlex(focusAnn, 'column', 4, 10);
  focusAnn.flex.leftPadding = 12;
  makeText(focusAnn, 'Spec', '↳ Focus: lumos blue ring glow + border brighten (see Email field)', 'Geist Mono', 400, 11, C.lumosBlue, { growType: 'auto-height' });

  return section;
};

const buildFooter = (parent, width, isMobile) => {
  const footer = makeBoard(parent, 'Section/Footer', width, isMobile ? 120 : 80, C.ink, {});
  addFlex(footer, 'row', 0, isMobile ? 24 : 48);
  footer.flex.alignItems = 'center';
  footer.flex.justifyContent = 'space-between';
  makeText(footer, 'Copyright', '© 2026 Rawad Abou Ibrahim', 'DM Sans', 400, 13, '#9CA3AF');
  if (!isMobile) {
    const links = makeBoard(footer, 'Links', 200, 24, null);
    addFlex(links, 'row', 24, 0);
    ['GitHub', 'LinkedIn', 'Email'].forEach((l) => makeText(links, l, l, 'DM Sans', 400, 13, C.gold));
  }
  return footer;
};

const buildPage = (name, width, isMobile) => {
  const frame = makeBoard(penpot.root, name, width, 0, C.parchment, {});
  frame.name = name;
  addFlex(frame, 'column', 0, 0);
  frame.flex.verticalSizing = 'auto';
  frame.flex.horizontalSizing = 'fix';

  buildHeader(frame, width, isMobile);
  buildHero(frame, width, isMobile);
  buildAbout(frame, width, isMobile);
  buildProjects(frame, width, isMobile);
  buildSkills(frame, width, isMobile);
  buildContact(frame, width, isMobile);
  buildFooter(frame, width, isMobile);

  await sleep(200);
  return { name, width, height: frame.height, id: frame.id };
};

// --- CLEANUP partial runs (safe to re-run) ---
penpotUtils.findShapes(
  (s) => ['Btn Default', 'Btn Hover', 'Test Button'].includes(s.name) || s.name === 'Button',
  penpot.root,
).forEach((s) => s.remove());

// --- MAIN ---
const btnVariants = createButtonComponents();
const cardVariants = createProjectCardComponents();
const navAnn = createNavAnnotation();

penpotUtils.setParentXY(btnVariants, 1500, 100);
penpotUtils.setParentXY(cardVariants, 1500, 280);
penpotUtils.setParentXY(navAnn, 1500, 620);

const desktop = await buildPage('Desktop/1440 — Portfolio v1', 1440, false);
await buildPage('Mobile/390 — Portfolio v1', 390, true);
const mobileFrame = penpotUtils.findShape((s) => s.name === 'Mobile/390 — Portfolio v1');
if (mobileFrame) penpotUtils.setParentXY(mobileFrame, 1600, 0);

return {
  ok: true,
  file: penpot.currentFile?.name,
  fileId: penpot.currentFile?.id,
  page: penpot.currentPage?.name,
  desktop,
  mobile: { name: 'Mobile/390 — Portfolio v1', id: mobileFrame?.id },
  components: ['Button/Primary', 'Card/Project', 'Annotation/Nav-Underline-Animation'],
};
