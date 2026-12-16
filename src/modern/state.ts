/* Shared state helpers for the modern layer. */
export type ToggleKey = 'hideHeaderAds' | 'darkMode';

const STORAGE_KEYS: Record<ToggleKey, string> = {
  hideHeaderAds: 'soulplus-hide-header-ads',
  darkMode: 'rinsp-dark-mode',
};

function gmGet(key: string): string | null {
  try {
    // @ts-ignore GM_* injected by userscript manager
    if (typeof GM_getValue === 'function') {
      const v = GM_getValue(key);
      return v == null ? null : String(v);
    }
  } catch (ignore) {}
  try {
    return localStorage.getItem(key);
  } catch (ignore) {}
  return null;
}

function gmSet(key: string, value: string | null): void {
  try {
    // @ts-ignore
    if (value == null && typeof GM_deleteValue === 'function') GM_deleteValue(key);
    // @ts-ignore
    if (value != null && typeof GM_setValue === 'function') GM_setValue(key, value);
  } catch (ignore) {}
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch (ignore) {}
}

export function getToggle(key: ToggleKey): boolean {
  const raw = gmGet(STORAGE_KEYS[key]);
  if (key === 'hideHeaderAds') {
    return raw == null ? true : raw === '1' || raw === 'true';
  }
  return raw != null && raw !== '' && raw !== '0' && raw !== 'false';
}

export function setToggle(key: ToggleKey, enabled: boolean): void {
  const raw = enabled ? '1' : '0';
  gmSet(STORAGE_KEYS[key], raw);
  if (key === 'hideHeaderAds') {
    document.body && document.body.classList.toggle('rinsp-hide-header-ads', enabled);
  } else if (key === 'darkMode') {
    document.documentElement.classList.toggle('rinsp-dark-mode', enabled);
  }
}
