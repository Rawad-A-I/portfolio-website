// Penpot MCP execute_code — Step 1: Design Tokens
// Run via Penpot MCP plugin after connecting to a file

const TOKENS = {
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
};

const catalog = penpot.library.local.tokens;
let set = catalog.sets.find((s) => s.name === 'Portfolio v1');
if (!set) set = catalog.addSet({ name: 'Portfolio v1' });
if (!set.active) set.toggleActive();

const upsert = (type, name, value) => {
  let t = set.tokens.find((x) => x.name === name);
  if (!t) t = set.addToken({ type, name, value });
  else t.value = value;
  return t;
};

Object.entries({
  'color.bg.parchment': TOKENS.parchment,
  'color.bg.parchment-light': TOKENS.parchmentLight,
  'color.fg.ink': TOKENS.ink,
  'color.fg.ink-muted': TOKENS.inkMuted,
  'color.accent.clay': TOKENS.clay,
  'color.accent.gold': TOKENS.gold,
  'color.bg.library': TOKENS.libraryNavy,
  'color.bg.library-alt': TOKENS.libraryPurple,
  'color.accent.lumos': TOKENS.lumosBlue,
  'color.bg.cream': TOKENS.cream,
}).forEach(([name, value]) => upsert('color', name, value));

[
  ['spacing.xs', '4px'],
  ['spacing.sm', '8px'],
  ['spacing.md', '16px'],
  ['spacing.lg', '24px'],
  ['spacing.xl', '32px'],
  ['spacing.2xl', '48px'],
  ['spacing.3xl', '64px'],
  ['spacing.4xl', '96px'],
  ['radius.sm', '6px'],
  ['radius.md', '12px'],
  ['radius.lg', '20px'],
  ['radius.xl', '28px'],
].forEach(([name, value]) => upsert('dimension', name, value));

return { ok: true, set: set.name, tokens: set.tokens.length };
