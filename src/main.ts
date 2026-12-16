// SoulPlus-Next entry point
// Progressive migration: legacy core keeps all existing behavior; modern Preact layer
// progressively takes over visual chrome without altering forum semantics.

import './legacy/legacy-core.js';
import { mountModernLayer } from './modern/mount';

function startModernLayer() {
  try {
    mountModernLayer();
  } catch (err) {
    console.error('[SoulPlus-Next] modern layer failed', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startModernLayer, { once: true });
} else {
  startModernLayer();
}
