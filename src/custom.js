const COLLAPSED = { width: 22, height: 64 };
const EXPANDED = { width: 300, height: 460 };

let currentY = null;

const screenH = () => screen.availHeight || screen.height || 800;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

async function setWindow(width, height, y) {
  const W = window.__TAURI__ && window.__TAURI__.window;
  if (!W) return;
  try {
    const w = W.getCurrentWindow();
    await w.setSize(new W.LogicalSize(width, height));
    await w.setPosition(new W.LogicalPosition(0, Math.round(y)));
  } catch (e) { console.warn('窗口调整失败', e); }
}

window.__getWindowY = () => currentY == null ? Math.round((screenH() - COLLAPSED.height) / 2) : currentY;

window.__setWindowY = y => {
  currentY = clamp(y, 0, screenH() - COLLAPSED.height);
  const W = window.__TAURI__ && window.__TAURI__.window;
  if (!W) return Promise.resolve();
  return W.getCurrentWindow().setPosition(new W.LogicalPosition(0, Math.round(currentY))).catch(() => {});
};

window.__resizeToCollapsed = () => {
  if (currentY == null) currentY = Math.round((screenH() - COLLAPSED.height) / 2);
  currentY = clamp(currentY, 0, screenH() - COLLAPSED.height);
  return setWindow(COLLAPSED.width, COLLAPSED.height, currentY);
};

window.__resizeToExpanded = () => {
  const y = clamp(window.__getWindowY(), 0, screenH() - EXPANDED.height);
  return setWindow(EXPANDED.width, EXPANDED.height, y);
};

const init = () => setTimeout(() => window.__resizeToCollapsed(), 150);
if (document.readyState === 'complete' || document.readyState === 'interactive') init();
else window.addEventListener('DOMContentLoaded', init);