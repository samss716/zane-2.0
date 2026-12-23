const SCROLL_STORAGE_KEY = "zane-scroll-positions";

export function readScrollMap() {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function writeScrollMap(map) {
  try {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function saveScrollPosition(pathname, y = window.scrollY) {
  if (!pathname || pathname === "/about") return;
  const map = readScrollMap();
  map[pathname] = y;
  writeScrollMap(map);
}
