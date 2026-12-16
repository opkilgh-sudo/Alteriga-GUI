((global) => {
  'use strict';

  const PALETTE = Object.freeze({
    frameBg: '#4C5042',
    accent: '#91604F',
    frameBorder: '#393C32',
  });

  const MAX_QUICK_SLOTS = 2;

  function createPixelArtDataUrl(drawFn, size = 32) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    drawFn(ctx, size);
    return c.toDataURL('image/png');
  }

  const FRAME_BG_URL = createPixelArtDataUrl((ctx) => {
    ctx.fillStyle = '#4c5042';
    ctx.fillRect(0, 0, 32, 32);

    ctx.fillStyle = '#565b4b';
    ctx.fillRect(2, 2, 10, 7);
    ctx.fillRect(17, 13, 11, 8);
    ctx.fillRect(4, 21, 9, 7);

    ctx.fillStyle = '#404438';
    ctx.fillRect(13, 3, 8, 6);
    ctx.fillRect(22, 5, 7, 5);
    ctx.fillRect(2, 12, 10, 7);
    ctx.fillRect(15, 23, 12, 6);

    ctx.fillStyle = '#33362c';
    ctx.fillRect(5, 8, 5, 1);
    ctx.fillRect(9, 9, 2, 2);
    ctx.fillRect(19, 17, 6, 1);
    ctx.fillRect(24, 18, 2, 2);
    ctx.fillRect(7, 26, 4, 1);

    ctx.fillStyle = '#6c725e';
    ctx.fillRect(3, 2, 7, 1);
    ctx.fillRect(18, 13, 8, 1);
    ctx.fillRect(5, 21, 6, 1);
  }, 32);

  const RETURN_BTN_BG_URL = createPixelArtDataUrl((ctx) => {
    ctx.fillStyle = '#b9433f';
    ctx.fillRect(0, 0, 32, 32);

    ctx.fillStyle = '#c8504c';
    ctx.fillRect(3, 3, 11, 8);
    ctx.fillRect(17, 15, 11, 9);

    ctx.fillStyle = '#9b322f';
    ctx.fillRect(16, 3, 12, 8);
    ctx.fillRect(3, 17, 11, 11);

    ctx.fillStyle = '#751f1d';
    ctx.fillRect(6, 9, 6, 1);
    ctx.fillRect(11, 10, 2, 2);
    ctx.fillRect(19, 21, 6, 1);

    ctx.fillStyle = '#f8a5a2';
    ctx.fillRect(3, 2, 9, 1);
    ctx.fillRect(2, 3, 1, 9);
    ctx.fillRect(18, 14, 8, 1);

    ctx.fillStyle = '#5a1413';
    ctx.fillRect(0, 0, 32, 2);
    ctx.fillRect(0, 30, 32, 2);
    ctx.fillRect(0, 0, 2, 32);
    ctx.fillRect(30, 0, 2, 32);
  }, 32);

  const SLOT_BG_URL = createPixelArtDataUrl((ctx) => {
    ctx.fillStyle = '#252825';
    ctx.fillRect(3, 3, 26, 26);

    ctx.fillStyle = '#191c1b';
    ctx.fillRect(6, 5, 20, 22);
    ctx.fillRect(5, 6, 22, 20);

    ctx.fillStyle = '#2f3430';
    ctx.fillRect(7, 7, 18, 18);

    ctx.fillStyle = '#383d39';
    ctx.fillRect(8, 8, 7, 5);
    ctx.fillRect(17, 14, 7, 5);

    ctx.fillStyle = '#212522';
    ctx.fillRect(16, 8, 8, 5);
    ctx.fillRect(8, 16, 7, 7);

    ctx.fillStyle = '#121514';
    ctx.fillRect(8, 11, 6, 1);
    ctx.fillRect(13, 12, 3, 1);
    ctx.fillRect(15, 13, 1, 4);
    ctx.fillRect(18, 17, 7, 1);
    ctx.fillRect(17, 18, 2, 2);
    ctx.fillRect(7, 20, 5, 1);
    ctx.fillRect(11, 21, 2, 3);
    ctx.fillRect(21, 9, 3, 1);

    ctx.fillStyle = '#5c6152';
    ctx.fillRect(6, 1, 20, 2);
    ctx.fillRect(6, 29, 20, 2);
    ctx.fillRect(1, 6, 2, 20);
    ctx.fillRect(29, 6, 2, 20);

    ctx.fillStyle = '#828873';
    ctx.fillRect(7, 2, 18, 1);
    ctx.fillRect(2, 7, 1, 18);
    ctx.fillRect(12, 2, 4, 1);

    ctx.fillStyle = '#414539';
    ctx.fillRect(7, 30, 18, 1);
    ctx.fillRect(29, 7, 1, 18);

    ctx.fillStyle = '#525748';
    ctx.fillRect(4, 3, 2, 1);
    ctx.fillRect(3, 4, 1, 2);
    ctx.fillRect(26, 3, 2, 1);
    ctx.fillRect(28, 4, 1, 2);
    ctx.fillRect(4, 28, 2, 1);
    ctx.fillRect(3, 26, 1, 2);
    ctx.fillRect(26, 28, 2, 1);
    ctx.fillRect(28, 26, 1, 2);

    ctx.fillStyle = '#161816';
    ctx.fillRect(6, 3, 20, 1);
    ctx.fillRect(4, 4, 2, 1);
    ctx.fillRect(3, 6, 1, 20);
    ctx.fillRect(26, 4, 2, 1);
    ctx.fillRect(28, 6, 1, 20);
    ctx.fillRect(6, 28, 20, 1);
    ctx.fillRect(4, 27, 2, 1);
    ctx.fillRect(26, 27, 2, 1);
  }, 32);

  const SLOT_ACTIVE_BG_URL = createPixelArtDataUrl((ctx) => {
    ctx.fillStyle = '#252825';
    ctx.fillRect(3, 3, 26, 26);

    ctx.fillStyle = '#191c1b';
    ctx.fillRect(6, 5, 20, 22);
    ctx.fillRect(5, 6, 22, 20);

    ctx.fillStyle = '#2f3430';
    ctx.fillRect(7, 7, 18, 18);

    ctx.fillStyle = '#383d39';
    ctx.fillRect(8, 8, 7, 5);
    ctx.fillRect(17, 14, 7, 5);

    ctx.fillStyle = '#212522';
    ctx.fillRect(16, 8, 8, 5);
    ctx.fillRect(8, 16, 7, 7);

    ctx.fillStyle = '#121514';
    ctx.fillRect(8, 11, 6, 1);
    ctx.fillRect(13, 12, 3, 1);
    ctx.fillRect(15, 13, 1, 4);
    ctx.fillRect(18, 17, 7, 1);
    ctx.fillRect(17, 18, 2, 2);
    ctx.fillRect(7, 20, 5, 1);
    ctx.fillRect(11, 21, 2, 3);
    ctx.fillRect(21, 9, 3, 1);

    ctx.fillStyle = '#eab308';
    ctx.fillRect(6, 1, 20, 2);
    ctx.fillRect(6, 29, 20, 2);
    ctx.fillRect(1, 6, 2, 20);
    ctx.fillRect(29, 6, 2, 20);

    ctx.fillStyle = '#fef08a';
    ctx.fillRect(7, 2, 18, 1);
    ctx.fillRect(2, 7, 1, 18);

    ctx.fillStyle = '#ca8a04';
    ctx.fillRect(7, 30, 18, 1);
    ctx.fillRect(29, 7, 1, 18);

    ctx.fillStyle = '#facc15';
    ctx.fillRect(4, 3, 2, 1);
    ctx.fillRect(3, 4, 1, 2);
    ctx.fillRect(26, 3, 2, 1);
    ctx.fillRect(28, 4, 1, 2);
    ctx.fillRect(4, 28, 2, 1);
    ctx.fillRect(3, 26, 1, 2);
    ctx.fillRect(26, 28, 2, 1);
    ctx.fillRect(28, 26, 1, 2);

    ctx.fillStyle = '#161816';
    ctx.fillRect(6, 3, 20, 1);
    ctx.fillRect(4, 4, 2, 1);
    ctx.fillRect(3, 6, 1, 20);
    ctx.fillRect(26, 4, 2, 1);
    ctx.fillRect(28, 6, 1, 20);
    ctx.fillRect(6, 28, 20, 1);
    ctx.fillRect(4, 27, 2, 1);
    ctx.fillRect(26, 27, 2, 1);
  }, 32);

  const TAB_BG_URL = createPixelArtDataUrl((ctx) => {
    ctx.fillStyle = '#4c5042';
    ctx.fillRect(8, 3, 16, 29);
    ctx.fillRect(6, 4, 20, 28);
    ctx.fillRect(4, 6, 24, 26);
    ctx.fillRect(2, 10, 28, 22);
    ctx.fillRect(0, 14, 32, 18);

    ctx.fillStyle = '#575c4c';
    ctx.fillRect(9, 7, 6, 5);
    ctx.fillRect(17, 12, 8, 6);
    ctx.fillRect(6, 17, 8, 6);

    ctx.fillStyle = '#848a75';
    ctx.fillRect(9, 4, 14, 2);
    ctx.fillRect(7, 5, 2, 2);
    ctx.fillRect(23, 5, 2, 2);
    ctx.fillRect(11, 7, 4, 1);

    ctx.fillStyle = '#3c4035';
    ctx.fillRect(4, 11, 2, 21);
    ctx.fillRect(6, 8, 2, 24);
    ctx.fillRect(26, 11, 2, 21);
    ctx.fillRect(24, 8, 2, 24);

    ctx.fillStyle = '#2d3028';
    ctx.fillRect(5, 13, 1, 19);
    ctx.fillRect(7, 10, 1, 22);
    ctx.fillRect(26, 13, 1, 19);
    ctx.fillRect(24, 10, 1, 22);
    ctx.fillRect(12, 11, 5, 1);
    ctx.fillRect(16, 12, 1, 2);

    ctx.fillStyle = '#1c1f19';
    ctx.fillRect(8, 2, 16, 1);
    ctx.fillRect(6, 3, 2, 1);
    ctx.fillRect(24, 3, 2, 1);
    ctx.fillRect(5, 4, 1, 2);
    ctx.fillRect(26, 4, 1, 2);
    ctx.fillRect(4, 6, 1, 3);
    ctx.fillRect(27, 6, 1, 3);
    ctx.fillRect(2, 9, 2, 2);
    ctx.fillRect(28, 9, 2, 2);
    ctx.fillRect(0, 11, 2, 3);
    ctx.fillRect(30, 11, 2, 3);
  }, 32);

  const TAB_ACTIVE_BG_URL = createPixelArtDataUrl((ctx) => {
    ctx.fillStyle = '#d96b66';
    ctx.fillRect(8, 3, 16, 29);
    ctx.fillRect(6, 4, 20, 28);
    ctx.fillRect(4, 6, 24, 26);
    ctx.fillRect(2, 10, 28, 22);
    ctx.fillRect(0, 14, 32, 18);

    ctx.fillStyle = '#e57c77';
    ctx.fillRect(9, 7, 6, 5);
    ctx.fillRect(17, 12, 8, 6);
    ctx.fillRect(6, 17, 8, 6);

    ctx.fillStyle = '#fecaca';
    ctx.fillRect(9, 4, 14, 2);
    ctx.fillRect(7, 5, 2, 2);
    ctx.fillRect(23, 5, 2, 2);
    ctx.fillRect(11, 7, 4, 1);

    ctx.fillStyle = '#a84542';
    ctx.fillRect(4, 11, 2, 21);
    ctx.fillRect(6, 8, 2, 24);
    ctx.fillRect(26, 11, 2, 21);
    ctx.fillRect(24, 8, 2, 24);

    ctx.fillStyle = '#7f2d2b';
    ctx.fillRect(5, 13, 1, 19);
    ctx.fillRect(7, 10, 1, 22);
    ctx.fillRect(26, 13, 1, 19);
    ctx.fillRect(24, 10, 1, 22);
    ctx.fillRect(12, 11, 5, 1);
    ctx.fillRect(16, 12, 1, 2);

    ctx.fillStyle = '#4c1615';
    ctx.fillRect(8, 2, 16, 1);
    ctx.fillRect(6, 3, 2, 1);
    ctx.fillRect(24, 3, 2, 1);
    ctx.fillRect(5, 4, 1, 2);
    ctx.fillRect(26, 4, 1, 2);
    ctx.fillRect(4, 6, 1, 3);
    ctx.fillRect(27, 6, 1, 3);
    ctx.fillRect(2, 9, 2, 2);
    ctx.fillRect(28, 9, 2, 2);
    ctx.fillRect(0, 11, 2, 3);
    ctx.fillRect(30, 11, 2, 3);
  }, 32);

  const STYLES = `
    :root {
      --alt-frame-bg: ${PALETTE.frameBg};
      --alt-accent: ${PALETTE.accent};
      --alt-frame-border: ${PALETTE.frameBorder};
      --alt-frame-stone: url("${FRAME_BG_URL}");
      --alt-return-stone: url("${RETURN_BTN_BG_URL}");
      --alt-slot-bg: url("${SLOT_BG_URL}");
      --alt-slot-active-bg: url("${SLOT_ACTIVE_BG_URL}");
      --alt-tab-bg: url("${TAB_BG_URL}");
      --alt-tab-active-bg: url("${TAB_ACTIVE_BG_URL}");
    }
    @keyframes altTabPop {
      0% { transform: translateY(3px); }
      50% { transform: translateY(-2px); }
      100% { transform: translateY(0); }
    }
    @keyframes altContentSlideIn {
      0% { transform: translateX(12px); opacity: 0; }
      100% { transform: translateX(0); opacity: 1; }
    }
    .alt-ui-root * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }
    .alt-bottom-dock {
      pointer-events: auto;
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      width: 100%;
      z-index: 20;
      display: flex;
      flex-direction: column;
    }
    .alt-tabs-bar {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: row;
      align-items: flex-end;
      gap: 6px;
      width: 100%;
      overflow-x: auto;
      overflow-y: visible;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      padding-left: 8px;
      margin-bottom: -4px;
    }
    .alt-tabs-bar::-webkit-scrollbar {
      display: none;
    }
    .alt-tab-btn {
      flex: 0 0 auto;
      width: 46px;
      height: 24px;
      padding: 4px 8px 6px 8px;
      border: none;
      background-color: transparent;
      background-image: var(--alt-tab-bg);
      background-size: 100% 100%;
      background-repeat: no-repeat;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .alt-tab-btn.active {
      background-image: var(--alt-tab-active-bg);
      animation: altTabPop 0.16s steps(3);
    }
    .alt-tab-btn img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      pointer-events: none;
    }
    .alt-bottom-frame {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 114px;
      display: flex;
      align-items: center;
      background-color: var(--alt-frame-bg);
      background-image: var(--alt-frame-stone);
      background-size: 64px 64px;
      background-repeat: repeat;
      border-top: 4px solid var(--alt-frame-border);
      box-shadow:
        inset 0 3px 0 #6c725e,
        inset 0 -4px 0 #2b2e25;
      padding: 0 2px 0 8px;
    }
    .alt-top-notice {
      position: absolute;
      top: 4px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      padding: 2px 8px;
      background-color: rgba(24, 26, 24, 0.9);
      border: 2px solid #ea580c;
      box-shadow: 2px 2px 0 #1c1917;
      color: #fb923c;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.3px;
      white-space: nowrap;
      pointer-events: none;
      display: none;
    }
    .alt-top-notice.visible {
      display: block;
    }
    .alt-scroll-wrap {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .alt-scrollbox {
      display: flex;
      flex-direction: row;
      align-items: center;
      width: 100%;
      height: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      padding: 6px 24px 6px 2px;
    }
    .alt-scrollbox::-webkit-scrollbar {
      display: none;
    }
    .alt-scrollbox.tab-animating {
      animation: altContentSlideIn 0.18s steps(4);
    }
    .alt-quick-group {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
    .alt-quick-slots {
      display: grid;
      grid-template-rows: repeat(2, 44px);
      grid-auto-flow: column;
      grid-auto-columns: 44px;
      gap: 7px 8px;
    }
    .alt-main-return-btn {
      width: 44px;
      height: 95px;
      border-radius: 3px;
      border: 2px solid #4d1312;
      background-color: #b9433f;
      background-image: var(--alt-return-stone);
      background-size: 100% 100%;
      background-repeat: no-repeat;
      box-shadow: 2px 2px 0 #23261e;
      display: none;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.08s steps(2);
    }
    .alt-main-return-btn.visible {
      display: inline-flex;
    }
    .alt-main-return-btn:active {
      transform: translate(1px, 1px);
      box-shadow: 1px 1px 0 #23261e;
    }
    .alt-main-return-btn svg {
      width: 22px;
      height: 22px;
      fill: #fff5f5;
      pointer-events: none;
    }
    .alt-quick-divider {
      width: 4px;
      height: 95px;
      margin: 0 8px 0 1px;
      background-color: var(--alt-frame-border);
      box-shadow: 2px 0 0 #626756;
    }
    .alt-subcat-container {
      flex: 0 0 auto;
      display: inline-flex;
      flex-direction: row;
      align-items: center;
    }
    .alt-subcat-group {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
    }
    .alt-subcat-divider {
      width: 4px;
      height: 95px;
      margin: 0 8px 0 1px;
      background-color: var(--alt-frame-border);
      box-shadow: 2px 0 0 #626756;
    }
    .alt-subcat-grid {
      flex: 0 0 auto;
      display: grid;
      grid-template-rows: repeat(2, 44px);
      grid-auto-flow: column;
      grid-auto-columns: 44px;
      gap: 7px 8px;
    }
    .alt-power-box {
      width: 44px;
      height: 44px;
      border: none;
      background-color: transparent;
      background-image: var(--alt-slot-bg);
      background-size: 100% 100%;
      background-repeat: no-repeat;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 7px;
      cursor: pointer;
      transition: transform 0.08s steps(2);
    }
    .alt-power-box:active {
      transform: translate(1px, 1px);
    }
    .alt-power-box.active {
      background-image: var(--alt-slot-active-bg);
    }
    .alt-power-box img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      pointer-events: none;
    }
    .alt-scroll-arrow {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.12s steps(2);
    }
    .alt-scroll-arrow.visible {
      opacity: 1;
    }
    .alt-scroll-arrow svg {
      width: 22px;
      height: 22px;
      fill: #4ade80;
      pointer-events: none;
    }
  `;

  function ensureStylesInjected() {
    if (!document.head) return;
    let styleEl = document.getElementById('alteriga-ui-styles');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'alteriga-ui-styles';
      styleEl.textContent = STYLES;
      document.head.appendChild(styleEl);
    } else if (styleEl.textContent !== STYLES) {
      styleEl.textContent = STYLES;
    }
  }

  class AlterigaHUD {
    constructor(options = {}) {
      this.height = options.height || 114;
      this.palette = PALETTE;
      this.mainTabId = options.mainTabId || 'main';
      this.defaultSubCategoryId = options.defaultSubCategoryId || 'general';
      this.defaultNoticeDuration = Number.isFinite(options.defaultNoticeDuration) ? options.defaultNoticeDuration : 5000;
      this.maxQuickSlots = MAX_QUICK_SLOTS;
      const rawTabs = options.tabs || options.categories;
      this.tabs = Array.isArray(rawTabs)
        ? rawTabs.filter((t) => t && t.id && t.id !== this.mainTabId).map((t) => ({ ...t }))
        : [];
      this.categories = this.tabs;
      this.tabMeta = new Map();
      for (const tab of this.tabs) {
        this.tabMeta.set(tab.id, {
          noticeText: tab.noticeText || '',
          noticeDuration: Number.isFinite(tab.noticeDuration) ? tab.noticeDuration : this.defaultNoticeDuration,
        });
      }
      this.onTabChange = typeof options.onTabChange === 'function'
        ? options.onTabChange
        : (typeof options.onCategoryChange === 'function' ? options.onCategoryChange : () => {});
      this.onQuickSlotClick = typeof options.onQuickSlotClick === 'function' ? options.onQuickSlotClick : null;
      this.onPowerSelect = typeof options.onPowerSelect === 'function' ? options.onPowerSelect : null;
      this.activeTabId = options.activeTabId || options.activeCategoryId || this.mainTabId;
      this.activeCategoryId = this.activeTabId;
      this.activeSubCategoryFilter = null;
      this.selectedPowerId = null;
      this.noticeTimer = null;
      this.animTimer = null;
      this.tabButtons = new Map();
      this.powerBoxes = new Map();
      this.quickSlots = [];
      this.tabPowers = new Map();
      this.categoryPowers = this.tabPowers;
      this.registeredSubCategories = new Map();
      this._onResize = () => this.updateArrowVisibility();

      ensureStylesInjected();
      this._buildDOM();
      this._bindScrollLogic();

      if (options.icons && typeof options.icons === 'object') {
        this.importIconMap(options.icons);
      }

      this.selectTab(this.activeTabId, false, false);
    }

    _playTabTransition() {
      if (!this.scrollBox) return;
      this.scrollBox.classList.remove('tab-animating');
      void this.scrollBox.offsetWidth;
      this.scrollBox.classList.add('tab-animating');
      if (this.animTimer) clearTimeout(this.animTimer);
      this.animTimer = setTimeout(() => {
        if (this.scrollBox) this.scrollBox.classList.remove('tab-animating');
      }, 200);
    }

    _applyIconUrl(container, iconUrl, altText = '') {
      container.innerHTML = '';
      if (!iconUrl) return;
      const img = document.createElement('img');
      img.src = iconUrl;
      img.alt = altText;
      container.appendChild(img);
    }

    _syncBoxVisual(box) {
      if (!box) return;
      const isActive = box.classList.contains('active');
      const baseUrl = box.dataset.iconUrl || '';
      const activeUrl = box.dataset.activeIconUrl || '';
      const finalUrl = isActive && activeUrl ? activeUrl : baseUrl;
      this._applyIconUrl(box, finalUrl, box.dataset.powerId || box.dataset.quickIndex || '');
    }

    _createTabButton(tab) {
      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.className = 'alt-tab-btn';
      tabBtn.dataset.tabId = tab.id;
      tabBtn.dataset.categoryId = tab.id;
      if (tab.id === this.activeTabId) tabBtn.classList.add('active');
      this._applyIconUrl(tabBtn, tab.iconUrl, tab.id);
      tabBtn.addEventListener('click', () => {
        if (this.activeTabId === tab.id) {
          this.goToMainTab();
        } else {
          this.selectTab(tab.id);
        }
      });
      return tabBtn;
    }

    addTab(tabConfig = {}, index = null) {
      if (!tabConfig || !tabConfig.id || tabConfig.id === this.mainTabId) return null;
      if (this.tabButtons.has(tabConfig.id)) {
        this.removeTab(tabConfig.id);
      }
      const tab = {
        id: tabConfig.id,
        iconUrl: tabConfig.iconUrl || '',
        noticeText: tabConfig.noticeText || '',
        noticeDuration: Number.isFinite(tabConfig.noticeDuration) ? tabConfig.noticeDuration : this.defaultNoticeDuration,
      };
      this.tabMeta.set(tab.id, {
        noticeText: tab.noticeText,
        noticeDuration: tab.noticeDuration,
      });

      const tabBtn = this._createTabButton(tab);
      if (Number.isInteger(index) && index >= 0 && index < this.tabs.length) {
        this.tabs.splice(index, 0, tab);
        const refTab = this.tabs[index + 1];
        const refBtn = refTab ? this.tabButtons.get(refTab.id) : null;
        this.tabsBar.insertBefore(tabBtn, refBtn || null);
      } else {
        this.tabs.push(tab);
        this.tabsBar.appendChild(tabBtn);
      }
      this.tabButtons.set(tab.id, tabBtn);
      return tabBtn;
    }

    removeTab(tabId) {
      if (!tabId || tabId === this.mainTabId) return false;
      const idx = this.tabs.findIndex((t) => t.id === tabId);
      if (idx !== -1) this.tabs.splice(idx, 1);
      const btn = this.tabButtons.get(tabId);
      if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
      this.tabButtons.delete(tabId);
      this.tabMeta.delete(tabId);
      this.tabPowers.delete(tabId);
      this.registeredSubCategories.delete(tabId);
      if (this.activeTabId === tabId) {
        this.goToMainTab();
      }
      return true;
    }

    showNotice(text, durationMs) {
      if (!this.topNoticeEl) return;
      if (this.noticeTimer) {
        clearTimeout(this.noticeTimer);
        this.noticeTimer = null;
      }
      const cleanText = String(text || '').trim();
      if (!cleanText) {
        this.topNoticeEl.textContent = '';
        this.topNoticeEl.classList.remove('visible');
        return;
      }
      const ms = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : this.defaultNoticeDuration;
      this.topNoticeEl.textContent = cleanText;
      this.topNoticeEl.classList.add('visible');
      this.noticeTimer = setTimeout(() => {
        this.topNoticeEl.classList.remove('visible');
      }, ms);
    }

    setTabNotice(tabId, noticeText, noticeDuration) {
      const prev = this.tabMeta.get(tabId) || {
        noticeText: '',
        noticeDuration: this.defaultNoticeDuration,
      };
      this.tabMeta.set(tabId, {
        noticeText: noticeText || '',
        noticeDuration: Number.isFinite(noticeDuration) ? noticeDuration : prev.noticeDuration,
      });
    }

    setCategoryNotice(categoryId, noticeText, noticeDuration) {
      this.setTabNotice(categoryId, noticeText, noticeDuration);
    }

    setTabIcon(tabId, iconUrl) {
      const tab = this.tabs.find((t) => t.id === tabId);
      if (tab) tab.iconUrl = iconUrl || '';
      const btn = this.tabButtons.get(tabId);
      if (btn) this._applyIconUrl(btn, iconUrl, tabId);
    }

    setCategoryIcon(categoryId, iconUrl) {
      this.setTabIcon(categoryId, iconUrl);
    }

    setPowerIcon(powerId, iconUrl, activeIconUrl) {
      const box = this.powerBoxes.get(powerId);
      if (box) {
        box.dataset.iconUrl = iconUrl || '';
        if (activeIconUrl !== undefined) {
          box.dataset.activeIconUrl = activeIconUrl || '';
        }
        this._syncBoxVisual(box);
      }
    }

    setQuickIcon(slotIndex, iconUrl, activeIconUrl) {
      if (slotIndex < 0 || slotIndex >= MAX_QUICK_SLOTS) return;
      const box = this.quickSlots[slotIndex];
      if (!box) return;
      box.dataset.iconUrl = iconUrl || '';
      if (activeIconUrl !== undefined) {
        box.dataset.activeIconUrl = activeIconUrl || '';
      }
      this._syncBoxVisual(box);
    }

    getQuickSlots() {
      return this.quickSlots.slice(0, MAX_QUICK_SLOTS);
    }

    getSelectedPowerId() {
      return this.selectedPowerId;
    }

    addSubCategory(tabId, subCategoryId) {
      if (!tabId || !subCategoryId) return;
      if (!this.registeredSubCategories.has(tabId)) {
        this.registeredSubCategories.set(tabId, new Set());
      }
      this.registeredSubCategories.get(tabId).add(subCategoryId);
      if (this.activeTabId === tabId) {
        this.renderTabPowers(tabId);
      }
    }

    removeSubCategory(tabId, subCategoryId, removeItems = false) {
      if (!tabId || !subCategoryId) return false;
      const extra = this.registeredSubCategories.get(tabId);
      if (extra) extra.delete(subCategoryId);

      const items = this.tabPowers.get(tabId);
      if (Array.isArray(items)) {
        if (removeItems) {
          const nextItems = items.filter((it) => (it.subCategory || this.defaultSubCategoryId) !== subCategoryId);
          this.tabPowers.set(tabId, nextItems);
        } else {
          for (const it of items) {
            if ((it.subCategory || this.defaultSubCategoryId) === subCategoryId) {
              it.subCategory = this.defaultSubCategoryId;
            }
          }
        }
      }

      if (this.activeSubCategoryFilter === subCategoryId) {
        this.activeSubCategoryFilter = null;
      }
      if (this.activeTabId === tabId) {
        this.renderTabPowers(tabId);
      }
      return true;
    }

    getSubCategories(tabId = this.activeTabId) {
      const list = [];
      const seen = new Set();
      const extra = this.registeredSubCategories.get(tabId);
      if (extra) {
        for (const sub of extra) {
          if (!seen.has(sub)) {
            seen.add(sub);
            list.push(sub);
          }
        }
      }
      const items = this.tabPowers.get(tabId) || [];
      for (const item of items) {
        const sub = item.subCategory || this.defaultSubCategoryId;
        if (!seen.has(sub)) {
          seen.add(sub);
          list.push(sub);
        }
      }
      return list;
    }

    setSubCategoryFilter(subCategoryId = null) {
      this.activeSubCategoryFilter = subCategoryId || null;
      this.renderTabPowers(this.activeTabId);
    }

    clearPowerSelection() {
      this.selectedPowerId = null;
      for (const box of this.powerBoxes.values()) {
        box.classList.remove('active');
        this._syncBoxVisual(box);
      }
      for (const qBox of this.quickSlots) {
        qBox.classList.remove('active');
        this._syncBoxVisual(qBox);
      }
    }

    exportIconMap() {
      const tabs = {};
      for (const tab of this.tabs) {
        tabs[tab.id] = tab.iconUrl || '';
      }
      const powers = {};
      for (const [id, box] of this.powerBoxes.entries()) {
        powers[id] = {
          iconUrl: box.dataset.iconUrl || '',
          activeIconUrl: box.dataset.activeIconUrl || '',
          subCategory: box.dataset.subCategory || this.defaultSubCategoryId,
        };
      }
      const quick = this.quickSlots.slice(0, MAX_QUICK_SLOTS).map((box) => ({
        iconUrl: box.dataset.iconUrl || '',
        activeIconUrl: box.dataset.activeIconUrl || '',
        subCategory: 'quick',
      }));
      return { tabs, powers, quick };
    }

    importIconMap(map = {}) {
      if (map.tabs && typeof map.tabs === 'object') {
        for (const [id, url] of Object.entries(map.tabs)) {
          if (id !== this.mainTabId) {
            this.setTabIcon(id, url);
          }
        }
      }
      if (map.powers && typeof map.powers === 'object') {
        for (const [id, entry] of Object.entries(map.powers)) {
          if (typeof entry === 'string') {
            this.setPowerIcon(id, entry);
          } else if (entry && typeof entry === 'object') {
            this.setPowerIcon(id, entry.iconUrl || '', entry.activeIconUrl || '');
          }
        }
      }
      if (Array.isArray(map.quick)) {
        map.quick.slice(0, MAX_QUICK_SLOTS).forEach((entry, idx) => {
          if (typeof entry === 'string') {
            this.setQuickIcon(idx, entry);
          } else if (entry && typeof entry === 'object') {
            this.setQuickIcon(idx, entry.iconUrl || '', entry.activeIconUrl || '');
          }
        });
      }
    }

    setTabPowers(tabId, items = []) {
      this.tabPowers.set(tabId, items.map((item) => ({
        ...item,
        subCategory: item.subCategory || this.defaultSubCategoryId,
      })));
      if (this.activeTabId === tabId) {
        this.renderTabPowers(tabId);
      }
    }

    addPower(tabId, item = {}, index = null) {
      if (!tabId || !item) return null;
      const list = this.tabPowers.get(tabId) || [];
      const normalized = {
        ...item,
        id: item.id || `power-${Date.now()}-${list.length + 1}`,
        subCategory: item.subCategory || this.defaultSubCategoryId,
      };
      if (Number.isInteger(index) && index >= 0 && index < list.length) {
        list.splice(index, 0, normalized);
      } else {
        list.push(normalized);
      }
      this.tabPowers.set(tabId, list);
      if (this.activeTabId === tabId) {
        this.renderTabPowers(tabId);
      }
      return normalized.id;
    }

    removePower(powerId) {
      if (!powerId) return false;
      let removed = false;
      for (const [tabId, list] of this.tabPowers.entries()) {
        const next = list.filter((it) => it.id !== powerId);
        if (next.length !== list.length) {
          this.tabPowers.set(tabId, next);
          removed = true;
        }
      }
      const box = this.powerBoxes.get(powerId);
      if (box) {
        if (box.parentNode) box.parentNode.removeChild(box);
        this.powerBoxes.delete(powerId);
        removed = true;
      }
      if (this.selectedPowerId === powerId) {
        this.selectedPowerId = null;
      }
      this.updateArrowVisibility();
      return removed;
    }

    setCategoryPowers(categoryId, items = []) {
      this.setTabPowers(categoryId, items);
    }

    renderTabPowers(tabId) {
      this.clearPowerBoxes();
      const allItems = this.tabPowers.get(tabId) || [];
      const items = this.activeSubCategoryFilter
        ? allItems.filter((item) => (item.subCategory || this.defaultSubCategoryId) === this.activeSubCategoryFilter)
        : allItems;

      const groups = new Map();
      const extra = this.registeredSubCategories.get(tabId);
      if (extra && !this.activeSubCategoryFilter) {
        for (const subId of extra) {
          if (!groups.has(subId)) groups.set(subId, []);
        }
      }
      for (const item of items) {
        const sub = item.subCategory || this.defaultSubCategoryId;
        if (!groups.has(sub)) groups.set(sub, []);
        groups.get(sub).push(item);
      }

      let groupIndex = 0;
      for (const [subId, groupItems] of groups.entries()) {
        const groupEl = document.createElement('div');
        groupEl.className = 'alt-subcat-group';
        groupEl.dataset.subCategory = subId;

        if (groupIndex > 0) {
          const divider = document.createElement('div');
          divider.className = 'alt-subcat-divider';
          divider.setAttribute('aria-hidden', 'true');
          groupEl.appendChild(divider);
        }

        const gridEl = document.createElement('div');
        gridEl.className = 'alt-subcat-grid';
        gridEl.dataset.subCategory = subId;

        for (const item of groupItems) {
          const box = this.createPowerBox({ ...item, subCategory: subId });
          gridEl.appendChild(box);
        }

        groupEl.appendChild(gridEl);
        this.subCatContainer.appendChild(groupEl);
        groupIndex += 1;
      }

      this.scrollBox.scrollLeft = 0;
      this.updateArrowVisibility();
    }

    renderCategoryPowers(categoryId) {
      this.renderTabPowers(categoryId);
    }

    _buildDOM() {
      this.root = document.createElement('div');
      this.root.className = 'alt-ui-root';

      this.bottomDock = document.createElement('div');
      this.bottomDock.className = 'alt-bottom-dock';

      this.tabsBar = document.createElement('div');
      this.tabsBar.className = 'alt-tabs-bar';

      for (const tab of this.tabs) {
        const tabBtn = this._createTabButton(tab);
        this.tabsBar.appendChild(tabBtn);
        this.tabButtons.set(tab.id, tabBtn);
      }

      this.bottomFrame = document.createElement('div');
      this.bottomFrame.className = 'alt-bottom-frame';
      this.bottomFrame.style.height = `${this.height}px`;

      this.topNoticeEl = document.createElement('div');
      this.topNoticeEl.className = 'alt-top-notice';

      this.scrollWrap = document.createElement('div');
      this.scrollWrap.className = 'alt-scroll-wrap';

      this.scrollBox = document.createElement('div');
      this.scrollBox.className = 'alt-scrollbox';

      this.quickGroup = document.createElement('div');
      this.quickGroup.className = 'alt-quick-group';
      this.quickGroup.dataset.subCategory = 'quick';

      this.mainReturnBtn = document.createElement('button');
      this.mainReturnBtn.type = 'button';
      this.mainReturnBtn.className = 'alt-main-return-btn';
      this.mainReturnBtn.setAttribute('aria-label', 'Main Tab');
      this.mainReturnBtn.innerHTML = `
        <svg viewBox="0 0 16 16">
          <path d="M10 3L8 3L8 5L6 5L6 7L4 7L4 9L6 9L6 11L8 11L8 13L10 13Z"/>
        </svg>
      `;
      this.mainReturnBtn.addEventListener('click', () => this.goToMainTab());

      this.quickSlotsWrap = document.createElement('div');
      this.quickSlotsWrap.className = 'alt-quick-slots';

      for (let i = 0; i < MAX_QUICK_SLOTS; i++) {
        const qBox = document.createElement('button');
        qBox.type = 'button';
        qBox.className = 'alt-power-box quick';
        qBox.dataset.quickIndex = String(i);
        qBox.dataset.subCategory = 'quick';
        qBox.dataset.iconUrl = '';
        qBox.dataset.activeIconUrl = '';
        qBox.addEventListener('click', () => {
          const wasActive = qBox.classList.contains('active');
          this.clearPowerSelection();
          if (!wasActive) {
            qBox.classList.add('active');
            this.selectedPowerId = `quick-${i}`;
          }
          this._syncBoxVisual(qBox);
          if (typeof this.onQuickSlotClick === 'function') {
            this.onQuickSlotClick(i, qBox, !wasActive);
          }
        });
        this.quickSlotsWrap.appendChild(qBox);
        this.quickSlots.push(qBox);
      }

      this.quickDivider = document.createElement('div');
      this.quickDivider.className = 'alt-quick-divider';
      this.quickDivider.setAttribute('aria-hidden', 'true');

      this.subCatContainer = document.createElement('div');
      this.subCatContainer.className = 'alt-subcat-container';

      this.quickGroup.appendChild(this.mainReturnBtn);
      this.quickGroup.appendChild(this.quickSlotsWrap);
      this.quickGroup.appendChild(this.quickDivider);

      this.scrollBox.appendChild(this.quickGroup);
      this.scrollBox.appendChild(this.subCatContainer);

      this.rightArrowIndicator = document.createElement('div');
      this.rightArrowIndicator.className = 'alt-scroll-arrow';
      this.rightArrowIndicator.setAttribute('aria-hidden', 'true');
      this.rightArrowIndicator.innerHTML = `
        <svg viewBox="0 0 16 16">
          <path d="M6 3L8 3L8 5L10 5L10 7L12 7L12 9L10 9L10 11L8 11L8 13L6 13Z"/>
        </svg>
      `;

      this.scrollWrap.appendChild(this.scrollBox);
      this.scrollWrap.appendChild(this.rightArrowIndicator);
      this.bottomFrame.appendChild(this.topNoticeEl);
      this.bottomFrame.appendChild(this.scrollWrap);
      this.bottomDock.appendChild(this.tabsBar);
      this.bottomDock.appendChild(this.bottomFrame);
      this.root.appendChild(this.bottomDock);
      document.body.appendChild(this.root);
    }

    _bindScrollLogic() {
      this.scrollBox.addEventListener('scroll', () => this.updateArrowVisibility(), { passive: true });
      window.addEventListener('resize', this._onResize);
      requestAnimationFrame(() => this.updateArrowVisibility());
    }

    goToMainTab() {
      this.selectTab(this.mainTabId, true, true);
    }

    selectTab(tabId, triggerCallback = true, animate = true) {
      this.clearPowerSelection();
      this.activeTabId = tabId;
      this.activeCategoryId = tabId;
      for (const [id, btn] of this.tabButtons.entries()) {
        btn.classList.toggle('active', id === tabId);
      }

      const isNotMain = tabId !== this.mainTabId;
      this.mainReturnBtn.classList.toggle('visible', isNotMain);

      if (this.tabPowers.has(tabId)) {
        this.renderTabPowers(tabId);
      }

      const meta = this.tabMeta.get(tabId);
      if (meta && meta.noticeText) {
        this.showNotice(meta.noticeText, meta.noticeDuration);
      }

      if (animate) {
        this._playTabTransition();
      }

      this.scrollBox.scrollLeft = 0;
      this.updateArrowVisibility();

      if (triggerCallback) {
        this.onTabChange(tabId);
      }
    }

    selectCategory(categoryId, triggerCallback = true) {
      this.selectTab(categoryId, triggerCallback, true);
    }

    updateArrowVisibility() {
      if (!this.scrollBox || !this.rightArrowIndicator) return;
      const { scrollLeft, scrollWidth, clientWidth } = this.scrollBox;
      const maxScrollLeft = scrollWidth - clientWidth;
      const canScrollRight = maxScrollLeft > 2 && scrollLeft < maxScrollLeft - 2;
      this.rightArrowIndicator.classList.toggle('visible', canScrollRight);
    }

    createPowerBox(options = {}) {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'alt-power-box';
      const id = options.id || `power-${this.powerBoxes.size + 1}`;
      const mode = options.mode === 'button' ? 'button' : 'toggle';
      const subCategory = options.subCategory || this.defaultSubCategoryId;
      box.dataset.powerId = id;
      box.dataset.mode = mode;
      box.dataset.subCategory = subCategory;
      box.dataset.iconUrl = options.iconUrl || '';
      box.dataset.activeIconUrl = options.activeIconUrl || '';
      this._syncBoxVisual(box);
      this.powerBoxes.set(id, box);

      box.addEventListener('click', () => {
        if (mode === 'button') {
          if (options.activeIconUrl) {
            this._applyIconUrl(box, options.activeIconUrl, id);
            setTimeout(() => {
              this._syncBoxVisual(box);
            }, 140);
          }
          if (options.noticeText) {
            this.showNotice(options.noticeText, options.noticeDuration);
          }
          if (typeof options.onClick === 'function') {
            options.onClick(box, true);
          }
          if (typeof this.onPowerSelect === 'function') {
            this.onPowerSelect(id, box, true);
          }
          return;
        }

        const wasActive = box.classList.contains('active');
        this.clearPowerSelection();
        if (!wasActive) {
          box.classList.add('active');
          this.selectedPowerId = id;
        }
        this._syncBoxVisual(box);

        if (typeof options.onClick === 'function') {
          options.onClick(box, !wasActive);
        }
        if (typeof this.onPowerSelect === 'function') {
          this.onPowerSelect(id, box, !wasActive);
        }
      });

      return box;
    }

    getFrame() {
      return this.bottomFrame;
    }

    getScrollBox() {
      return this.scrollBox;
    }

    appendPowerBox(el) {
      const sub = el?.dataset?.subCategory || this.defaultSubCategoryId;
      let targetGrid = this.subCatContainer.querySelector(`.alt-subcat-grid[data-sub-category="${CSS.escape(sub)}"]`);
      if (!targetGrid) {
        const hasAnyGroup = this.subCatContainer.children.length > 0;
        const groupEl = document.createElement('div');
        groupEl.className = 'alt-subcat-group';
        groupEl.dataset.subCategory = sub;
        if (hasAnyGroup) {
          const divider = document.createElement('div');
          divider.className = 'alt-subcat-divider';
          divider.setAttribute('aria-hidden', 'true');
          groupEl.appendChild(divider);
        }
        targetGrid = document.createElement('div');
        targetGrid.className = 'alt-subcat-grid';
        targetGrid.dataset.subCategory = sub;
        groupEl.appendChild(targetGrid);
        this.subCatContainer.appendChild(groupEl);
      }
      targetGrid.appendChild(el);
      this.updateArrowVisibility();
    }

    clearPowerBoxes() {
      this.subCatContainer.innerHTML = '';
      this.powerBoxes.clear();
      this.updateArrowVisibility();
    }

    destroy() {
      window.removeEventListener('resize', this._onResize);
      if (this.noticeTimer) clearTimeout(this.noticeTimer);
      if (this.animTimer) clearTimeout(this.animTimer);
      if (this.root && this.root.parentNode) {
        this.root.parentNode.removeChild(this.root);
      }
    }
  }

  global.AlterigaUI = {
    version: '2.2.0',
    palette: PALETTE,
    maxQuickSlots: MAX_QUICK_SLOTS,
    createHUD(options) {
      return new AlterigaHUD(options);
    },
  };
})(window);
