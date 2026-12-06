
let documentDarkPalette;

// Each PDF.js window is configured once, from its opening settings snapshot.
export function getDocumentDarkPalette() {
  return documentDarkPalette;
}

export function configureAppOptions(metadata) {

  window.PDFViewerApplicationOptions.set("defaultUrl", `${metadata.settings.providers.url}?data=${metadata.data}`)

  const page = metadata.settings.theme.page;
  documentDarkPalette = Object.freeze({
    background: page.darkBackground,
    foreground: page.darkForeground,
  });
  window.PDFViewerApplicationOptions.set("forcePageColors", page.darkMode === true);
  window.PDFViewerApplicationOptions.set("pageColorsForeground", page.darkMode === true ? page.darkForeground : "CanvasText");
  window.PDFViewerApplicationOptions.set("pageColorsBackground", page.darkMode === true ? page.darkBackground : "Canvas");

  let highlightConfig = []

  for (const [key, value] of Object.entries(metadata.settings.theme.highlight)) {
    highlightConfig.push(`${key}=${value}`)
  }

  window.PDFViewerApplicationOptions.set("highlightEditorColors", highlightConfig.join(","))
}
