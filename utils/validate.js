// Validações simples para inputs da API.
function isValidUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const u = new URL(value.trim());
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeFilename(name) {
  return String(name || 'download')
    .replace(/[\\/:*?"<>|\r\n]+/g, '_')
    .slice(0, 120);
}

module.exports = { isValidUrl, sanitizeFilename };
