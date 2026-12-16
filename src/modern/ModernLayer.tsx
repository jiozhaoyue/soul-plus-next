/* Preact modern chrome: sticky toolbar + quick settings panel + toast. */
import { h, FunctionComponent } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { getToggle, setToggle } from './state';

export interface ModernLayerProps {
  onOpenSettings: () => void;
}

function Switch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label class="spn-switch">
      <input type="checkbox" checked={checked} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} />
      <span class="spn-track" />
      <span class="spn-thumb" />
    </label>
  );
}

const SettingsPanel: FunctionComponent<{ onClose: () => void }> = ({ onClose }) => {
  const [hideAds, setHideAds] = useState(getToggle('hideHeaderAds'));
  const [dark, setDark] = useState(getToggle('darkMode'));

  const toggleAds = (v: boolean) => {
    setHideAds(v);
    setToggle('hideHeaderAds', v);
  };
  const toggleDark = (v: boolean) => {
    setDark(v);
    setToggle('darkMode', v);
  };

  return (
    <aside class="spn-panel" role="dialog" aria-label="SoulPlus-Next 设置">
      <h2>SoulPlus-Next 设置</h2>
      <div class="spn-row">
        <div>
          <div class="spn-row-label">隐藏顶部已知推广位</div>
          <div class="spn-row-note">仅隐藏 #header 内固定推广位，不拦截请求、不移除 DOM</div>
        </div>
        <Switch checked={hideAds} onChange={toggleAds} />
      </div>
      <div class="spn-row">
        <div>
          <div class="spn-row-label">暗黑模式</div>
          <div class="spn-row-note">与 legacy 设置面板共用同一开关</div>
        </div>
        <Switch checked={dark} onChange={toggleDark} />
      </div>
      <div class="spn-row">
        <div>
          <div class="spn-row-label">快捷导航</div>
          <div class="spn-row-note">回到页面顶部、打开个人设置页或功能简介帖</div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button class="spn-btn" type="button" onClick={() => document.getElementById('toptool')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            顶部
          </button>
          <button class="spn-btn" type="button" onClick={() => window.open(document.location.origin + '/u.php', '_blank')}>
            设置页
          </button>
          <button class="spn-btn" type="button" onClick={() => window.open(document.location.origin + '/read.php?tid-2086932.html', '_blank')}>
            简介
          </button>
        </div>
      </div>
      <div class="spn-row" style={{ borderBottom: '0', paddingBottom: '2px' }}>
        <span class="spn-row-note">完整选项位于个人首页的原始设置面板。</span>
        <button class="spn-btn" type="button" onClick={onClose}>
          关闭
        </button>
      </div>
    </aside>
  );
};

export const ModernToolbar: FunctionComponent<ModernLayerProps> = ({ onOpenSettings }) => {
  const [panelOpen, setPanelOpen] = useState(false);
  const [dark, setDark] = useState(getToggle('darkMode'));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleDarkQuick = () => {
    const next = !dark;
    setDark(next);
    setToggle('darkMode', next);
  };

  return (
    <>
      <div class="spn-modern-toolbar" role="navigation" aria-label="SoulPlus-Next 快捷工具条">
        <div class="spn-brand">
          <span class="spn-brand-dot" />
          <span>SoulPlus-Next</span>
        </div>
        <div class="spn-actions">
          <button class="spn-btn spn-btn-primary" type="button" onClick={onOpenSettings}>
            设置
          </button>
          <button class="spn-btn" type="button" onClick={() => setPanelOpen((v) => !v)}>
            快捷开关
          </button>
          <button class="spn-btn" type="button" onClick={toggleDarkQuick} aria-pressed={dark}>
            {dark ? '☀ 亮色' : '☾ 暗黑'}
          </button>
          <button
            class="spn-btn"
            type="button"
            onClick={() => document.getElementById('toptool')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            回到顶部
          </button>
        </div>
      </div>
      {panelOpen && <SettingsPanel onClose={() => setPanelOpen(false)} />}
    </>
  );
};
