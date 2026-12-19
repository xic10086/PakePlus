window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// ===== 窗口尺寸配置 =====
var COLLAPSED = { width: 22, height: 64 };   // 收起：小标签
var EXPANDED  = { width: 360, height: 540 }; // 展开：面板

function getAppWindow() {
  if (!window.__TAURI__ || !window.__TAURI__.window) return null;
  return window.__TAURI__.window.getCurrentWindow();
}

// 统一设置窗口尺寸 + 贴屏幕左侧垂直居中
async function applyWindowState(width, height) {
  var appWindow = getAppWindow();
  if (!appWindow) return;

  var LogicalSize = window.__TAURI__.window.LogicalSize;
  var LogicalPosition = window.__TAURI__.window.LogicalPosition;

  var screenH = window.screen.availHeight || window.screen.height || 800;
  var y = Math.max(0, Math.round((screenH - height) / 2));

  try {
    await appWindow.setSize(new LogicalSize(width, height));
    await appWindow.setPosition(new LogicalPosition(0, y));
  } catch (e) {
    console.warn('窗口调整失败', e);
  }
}

// 暴露给 HTML 里的脚本调用
window.__resizeToCollapsed = function () {
  return applyWindowState(COLLAPSED.width, COLLAPSED.height);
};

window.__resizeToExpanded = function () {
  return applyWindowState(EXPANDED.width, EXPANDED.height);
};

// 启动后立刻贴边收起（兼容脚本注入时机）
function initCollapsed() {
  setTimeout(function () {
    if (typeof window.__resizeToCollapsed === 'function') {
      window.__resizeToCollapsed();
    }
  }, 150);
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initCollapsed();
} else {
  window.addEventListener('DOMContentLoaded', initCollapsed);
}