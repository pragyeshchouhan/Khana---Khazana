export function getRouteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page') || 'home';
  const id = params.get('id') || null;
  if (page === 'recipe' && id) {
    return { view: 'detail', selectedId: id };
  }
  if (page === 'dishes' || page === 'shopping' || page === 'add') {
    return { view: page === 'dishes' ? 'list' : page, selectedId: null };
  }
  return { view: 'home', selectedId: null };
}

export function buildPageUrl(page, id = null) {
  const base = window.location.pathname || '/';
  if (page === 'home') return base;
  if (page === 'detail' && id) {
    return `${base}?page=recipe&id=${encodeURIComponent(id)}`;
  }
  if (page === 'list') return `${base}?page=dishes`;
  if (page === 'shopping') return `${base}?page=shopping`;
  if (page === 'add') return `${base}?page=add`;
  return base;
}

export function openPageInNewTab(page, id = null) {
  const url = buildPageUrl(page, id);
  window.open(url, '_blank', 'noopener,noreferrer');
}

