// Registro de provedores. Cada provedor apenas descreve como reconhecer a URL.
// A extração real é feita por yt-dlp em /services/mediaService.js, mas manter
// esta camada permite adicionar lógica específica no futuro sem tocar no core.

const providers = [
  { name: 'youtube',  match: /(?:youtube\.com|youtu\.be)/i },
  { name: 'tiktok',   match: /tiktok\.com/i },
  { name: 'instagram',match: /instagram\.com/i },
  { name: 'facebook', match: /(?:facebook\.com|fb\.watch)/i },
  { name: 'vimeo',    match: /vimeo\.com/i },
  { name: 'x',        match: /(?:twitter\.com|x\.com)/i },
  { name: 'pinterest',match: /(?:pinterest\.com|pin\.it)/i },
];

function detectProvider(url) {
  const found = providers.find((p) => p.match.test(url));
  return found ? found.name : 'generic';
}

function isSupported(url) {
  // Como yt-dlp suporta centenas de sites, aceitamos qualquer URL válida
  // e usamos o detector apenas para exibir a plataforma na UI.
  return true;
}

module.exports = { detectProvider, isSupported, providers };
