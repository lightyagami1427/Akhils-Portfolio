// Tiny path router. Case studies live at /work/<slug>; the home page uses #section anchors.
export const LOCATION_EVENT = 'locationchange';

export const caseStudyPath = (slug) => `/work/${slug}`;

export const navigate = (to) => {
  window.history.pushState(null, '', to);
  window.dispatchEvent(new Event(LOCATION_EVENT));
};

// Reads the current route. Old /#case-<slug> links are rewritten to /work/<slug>.
export const readRoute = () => {
  const { pathname, hash } = window.location;
  if (hash.startsWith('#case-')) {
    const slug = hash.slice('#case-'.length);
    window.history.replaceState(null, '', caseStudyPath(slug));
    return { slug, hash: '' };
  }
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  return { slug: match ? decodeURIComponent(match[1]) : null, hash };
};

// True when the click should be left to the browser (new tab, download, etc.)
export const isModifiedClick = (event) =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
