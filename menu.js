// ハンバーガーメニュー（全ページ共通）
// ヘッダーの [data-menu-button] を押すと、#site-menu が右上から円形に広がって開く。
// 閉じる操作：もう一度ボタン / メニュー内のリンク / Esc キー
(() => {
  const button = document.querySelector("[data-menu-button]");
  const menu = document.getElementById("site-menu");
  if (!button || !menu) return;

  const style = document.createElement("style");
  style.textContent = `
    .site-menu {
      clip-path: circle(0px at var(--mx, calc(100% - 2.5rem)) var(--my, 2.25rem));
      visibility: hidden;
      transition: clip-path 0.7s cubic-bezier(0.77, 0, 0.18, 1), visibility 0s linear 0.7s;
    }
    .site-menu.is-open {
      clip-path: circle(150vmax at var(--mx, calc(100% - 2.5rem)) var(--my, 2.25rem));
      visibility: visible;
      transition: clip-path 0.8s cubic-bezier(0.77, 0, 0.18, 1), visibility 0s;
    }
    .site-menu [data-menu-item] {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.4s ease, transform 0.4s ease;
    }
    .site-menu.is-open [data-menu-item] {
      opacity: 1;
      transform: none;
      transition: opacity 0.7s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
      transition-delay: calc(0.25s + var(--i, 0) * 0.06s);
    }
    [data-menu-button] .menu-line {
      position: absolute;
      right: 0;
      height: 1.5px;
      border-radius: 9999px;
      background: currentColor;
      transition: width 0.35s cubic-bezier(0.65, 0, 0.35, 1), top 0.35s cubic-bezier(0.65, 0, 0.35, 1), transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
    }
    [data-menu-button] .menu-line-1 { top: 4px; width: 28px; }
    [data-menu-button] .menu-line-2 { top: 11px; width: 16px; }
    [data-menu-button]:hover .menu-line-2 { width: 28px; }
    [data-menu-button][aria-expanded="true"] .menu-line-1,
    [data-menu-button][aria-expanded="true"] .menu-line-2 { top: 7.25px; width: 22px; }
    [data-menu-button][aria-expanded="true"] .menu-line-1 { transform: rotate(45deg); }
    [data-menu-button][aria-expanded="true"] .menu-line-2 { transform: rotate(-45deg); }
    [data-menu-button] [data-menu-label] { display: inline-block; transition: opacity 0.2s ease, transform 0.3s ease; }
    @media (prefers-reduced-motion: reduce) {
      .site-menu, .site-menu.is-open, .site-menu [data-menu-item], .site-menu.is-open [data-menu-item], [data-menu-button] .menu-line {
        transition: none;
      }
    }
  `;
  document.head.appendChild(style);

  const setOpen = (open) => {
    // 円が広がる中心を、ボタンの位置に合わせる
    const rect = button.getBoundingClientRect();
    menu.style.setProperty("--mx", `${rect.left + rect.width / 2}px`);
    menu.style.setProperty("--my", `${rect.top + rect.height / 2}px`);
    menu.classList.toggle("is-open", open);
    menu.inert = !open;
    menu.setAttribute("aria-hidden", String(!open));
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    const label = button.querySelector("[data-menu-label]");
    if (label) label.textContent = open ? "CLOSE" : "MENU";
    document.documentElement.style.overflow = open ? "hidden" : "";
  };

  setOpen(false);
  button.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
})();
