// Chunk A: cleanup partial runs + component boards (run first if full script times out)
penpotUtils.findShapes(
  (s) => ['Btn Default', 'Btn Hover', 'Test Button', 'Button'].includes(s.name)
    || s.name?.startsWith('Button/Primary/')
    || s.name?.startsWith('Card/Project/'),
  penpot.root,
).forEach((s) => { try { s.remove(); } catch (e) {} });

// Load helpers from 02-full-design.js via storage if present; else inline minimal run uses full script chunk B.

return {
  ok: true,
  remaining: penpot.root.children?.map((c) => c.name) || [],
  note: 'Run 02-full-design.js next (fixed script avoids variant API)',
};
