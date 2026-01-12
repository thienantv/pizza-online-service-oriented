// Categories services: data helpers only.

export function normalizeCategory(c = {}) {
  return {
    id: c.id || c.ma || null,
    name: c.name || c.ten || null,
    ...c
  };
}

export function buildCategoryTree(list = []) {
  // simple tree builder (flat parent_id -> children)
  const map = {};
  list.forEach(i => { map[i.id] = { ...i, children: [] }; });
  const roots = [];
  list.forEach(i => {
    const node = map[i.id];
    if (node && map[i.id]) map[i.id].children.push(node);
    else roots.push(node);
  });
  return roots;
}
