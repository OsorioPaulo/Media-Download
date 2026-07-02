const { isValidUrl, sanitizeFilename } = require('../utils/validate');
const mediaService = require('../services/mediaService');

async function download(req, res, next) {
  try {
    const { url, format = 'video', quality = 'best', title } = req.body || {};
    if (!isValidUrl(url)) {
      return res.status(400).json({ error: 'URL inválida.' });
    }
    if (!['video', 'audio'].includes(format)) {
      return res.status(400).json({ error: 'Formato inválido.' });
    }

    const base = sanitizeFilename(title || 'media');
    mediaService.streamDownload(url.trim(), format, quality, res, base);
  } catch (err) {
    next(err);
  }
}

module.exports = { download };
