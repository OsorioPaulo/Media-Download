const { isValidUrl } = require('../utils/validate');
const mediaService = require('../services/mediaService');

async function getInfo(req, res, next) {
  try {
    const { url } = req.body || {};
    if (!isValidUrl(url)) {
      return res.status(400).json({ error: 'URL inválida. Cole um link http(s) válido.' });
    }
    const info = await mediaService.getInfo(url.trim());
    res.json(info);
  } catch (err) {
    console.error('[info] erro:', err.message);
    res.status(422).json({
      error: 'Não foi possível obter informações deste link. Verifique se é público e suportado.',
    });
  }
}

module.exports = { getInfo };
