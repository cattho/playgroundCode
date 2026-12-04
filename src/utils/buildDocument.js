/**
 * Construye un documento HTML completo y válido a partir del código del usuario.
 *
 * - Si el HTML ya es un documento completo, inyecta el CSS en <head> y el JS antes
 *   de </body> (sin anidar <html> ni duplicar el DOCTYPE).
 * - Si el HTML es un fragmento, lo envuelve en un documento mínimo.
 * - Escapa `</script` dentro del JS para que no rompa el documento.
 */
export function buildDocument(html = "", css = "", js = "") {
  const safeJs = js.replace(/<\/script/gi, "<\\/script");
  const styleTag = `<style>\n${css}\n</style>`;
  const scriptTag = `<script>\n${safeJs}\n</script>`;

  const source = html.trim();
  const isFullDocument = /<html[\s>]/i.test(source);

  if (!isFullDocument) {
    return [
      "<!DOCTYPE html>",
      '<html lang="es">',
      "<head>",
      '<meta charset="UTF-8" />',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      styleTag,
      "</head>",
      "<body>",
      source,
      scriptTag,
      "</body>",
      "</html>",
    ].join("\n");
  }

  let doc = source;

  // Inyectar CSS dentro del <head>
  if (/<\/head>/i.test(doc)) {
    doc = doc.replace(/<\/head>/i, () => `${styleTag}\n</head>`);
  } else if (/<head(\s[^>]*)?>/i.test(doc)) {
    doc = doc.replace(/<head(\s[^>]*)?>/i, (match) => `${match}\n${styleTag}`);
  } else {
    doc = doc.replace(
      /<html(\s[^>]*)?>/i,
      (match) => `${match}\n<head>${styleTag}</head>`
    );
  }

  // Inyectar JS antes de </body> (o al final del documento)
  if (/<\/body>/i.test(doc)) {
    doc = doc.replace(/<\/body>/i, () => `${scriptTag}\n</body>`);
  } else if (/<\/html>/i.test(doc)) {
    doc = doc.replace(/<\/html>/i, () => `${scriptTag}\n</html>`);
  } else {
    doc = `${doc}\n${scriptTag}`;
  }

  return doc;
}
