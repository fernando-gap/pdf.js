// Installed once per viewer document; listeners die with its WebContents.
export function installSelectionCopyMenu() {
  if (document.getElementById("muon-selection-copy-menu")) return;

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("./selection-copy-menu.css", import.meta.url).href;
  document.head.append(stylesheet);

  const menu = document.createElement("div");
  menu.id = "muon-selection-copy-menu";
  menu.setAttribute("popover", "manual");
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", "Selected PDF text");
  menu.innerHTML = `<button type="button" role="menuitem"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg><span>Copy</span></button>`;
  document.body.append(menu);
  const button = menu.querySelector("button");
  let selectedText;
  let savedRange;

  function restoreSelection() {
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(savedRange);
  }

  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(selectedText);
    menu.hidePopover();
    restoreSelection();
  });

  window.addEventListener("pointerdown", event => {
    if (!menu.matches(":popover-open") || menu.contains(event.target)) return;
    // Consume only the dismissing press so PDF.js cannot collapse the range.
    event.preventDefault();
    event.stopImmediatePropagation();
    menu.hidePopover();
    restoreSelection();
  }, true);

  window.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !menu.matches(":popover-open")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    menu.hidePopover();
    restoreSelection();
  }, true);

  window.addEventListener("contextmenu", event => {
    const selection = window.getSelection();
    if (event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), .annotationEditorLayer, .annotationLayer, [role="menu"], [role="dialog"]')) return;
    if (!event.target.closest(".textLayer") || selection.isCollapsed || !selection.toString().trim()) return;
    const range = selection.getRangeAt(0);
    if (!range.startContainer.parentElement?.closest(".textLayer") ||
        !range.endContainer.parentElement?.closest(".textLayer")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    selectedText = selection.toString();
    savedRange = selection.getRangeAt(0).cloneRange();
    menu.style.left = `${event.clientX}px`;
    menu.style.top = `${event.clientY}px`;
    menu.showPopover();
    const bounds = menu.getBoundingClientRect();
    menu.style.left = `${Math.max(4, Math.min(event.clientX, window.innerWidth - bounds.width - 4))}px`;
    menu.style.top = `${Math.max(4, Math.min(event.clientY, window.innerHeight - bounds.height - 4))}px`;
    button.focus({ preventScroll: true });
    restoreSelection();
  }, true);
}
