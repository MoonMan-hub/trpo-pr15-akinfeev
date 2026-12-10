// CSV с разделителем «;»: в начале файла может быть BOM, первая строка это заголовок
export function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => line.trim())
  return lines.slice(1).map(line => line.split(';'))
}
