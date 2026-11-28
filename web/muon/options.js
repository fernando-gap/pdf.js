
export function configureAppOptions(metadata) {

  window.PDFViewerApplicationOptions.set("defaultUrl", `${metadata.settings.providers.url}?data=${metadata.data}`)

  window.PDFViewerApplicationOptions.set("forcePageColors", metadata.settings.theme.page.forceColors)
  window.PDFViewerApplicationOptions.set("pageColorsForeground", metadata.settings.theme.page.foreground)
  window.PDFViewerApplicationOptions.set("pageColorsBackground", metadata.settings.theme.page.background)

  let highlightConfig = []

  console.log(metadata)

  for (const [key, value] of Object.entries(metadata.settings.theme.highlight)) {
    highlightConfig.push(`${key}=${value}`)
  }

  window.PDFViewerApplicationOptions.set("highlightEditorColors", highlightConfig.join(","))
}
