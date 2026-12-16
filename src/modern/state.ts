/* Shared state helpers for the modern layer.
 * Reads/writes the same GM + localStorage keys used by the legacy core so both UIs
 * stay in sync (legacy key: my_config#<uid>; modern toggles use soulplus-* mirrors).
 */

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
    // Also sync into the legacy my_config entry when a user id can be found.
    syncLegacyMainConfig('hideHeaderAds', enabled);
  } else if (key === 'darkMode') {
    document.documentElement.classList.toggle('rinsp-dark-mode', enabled);
    try {
      if (enabled) gmSet('rinsp-dark-mode', '1');
      else gmSet('rinsp-dark-mode', null);
    } catch (ignore) {}
  }
}

function findUserId(): string | null {
  const userWrap = document.querySelector('#user_info #showface .user-infoWraptwo');
  if (userWrap) {
    const m = userWrap.textContent?.match(/\sUID: +(\d+)\s/);
    if (m) return m[1];
  }
  const selfInfo = document.querySelector('#menu_profile .ul2 a[href^="u.php?action-show-uid-"]');
  if (selfInfo && selfInfo.textContent === '查看个人资料') {
    const href = selfInfo.getAttribute('href') || '';
    const id = href.substring(22);
    if (id) return id;
  }
  return null;
}

function syncLegacyMainConfig(field: string, value: unknown): void {
  try {
    const uid = findUserId();
    if (!uid) return;
    const key = 'my_config#' + uid;
    const raw = gmGet(key);
    if (!raw) return;
    const cfg = JSON.parse(raw);
    if (cfg && typeof cfg === 'object') {
      cfg[field] = value;
      gmSet(key, JSON.stringify(cfg));
    }
  } catch (ignore) {}
}
