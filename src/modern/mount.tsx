/* Mount the Preact modern layer into the forum page. */
import { render } from 'preact';
import { ModernToolbar } from './ModernLayer';
import styles from './styles.css';

function injectStyles(): void {
  if (document.querySelector('style[data-spn-modern-style]')) return;
  const style = document.createElement('style');
  style.setAttribute('data-spn-modern-style', '1');
  style.textContent = styles as unknown as string;
  (document.head || document.documentElement).appendChild(style);
}

function openLegacySettings(): void {
  const url = document.location.origin + '/u.php';
  window.open(url, '_blank');
}

export function mountModernLayer(): void {
  if (!document.body) return;
  if (!document.querySelector('#main') && !document.querySelector('#header')) {
    // Not a forum page we should decorate (e.g. admin page) — skip silently.
    return;
  }
  injectStyles();
  document.documentElement.classList.add('spn-modern-ui');

  if (document.querySelector('.spn-modern-toolbar')) return;
  const host = document.createElement('div');
  host.id = 'spn-modern-root';
  const anchor = document.body.firstChild || document.body;
  document.body.insertBefore(host, anchor);
  render(<ModernToolbar onOpenSettings={openLegacySettings} />, host);
}
