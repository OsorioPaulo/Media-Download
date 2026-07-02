// Camada de serviço: encapsula chamadas ao yt-dlp.
const youtubedl = require('youtube-dl-exec');
const { detectProvider } = require('../providers');

const COMMON_OPTS = {
  noWarnings: true,
  noCheckCertificates: true,
  preferFreeFormats: true,
  addHeader: ['referer:youtube.com', 'user-agent:Mozilla/5.0'],
};

/**
 * Retorna metadados normalizados de uma URL.
 */
async function getInfo(url) {
  const raw = await youtubedl(url, {
    dumpSingleJson: true,
    ...COMMON_OPTS,
  });

  const formats = Array.isArray(raw.formats) ? raw.formats : [];

  // Normaliza formatos em algo simples pro frontend.
  const normalized = formats
    .filter((f) => f.url && (f.vcodec !== 'none' || f.acodec !== 'none'))
    .map((f) => ({
      formatId: f.format_id,
      ext: f.ext,
      resolution: f.height ? `${f.height}p` : (f.acodec !== 'none' ? 'audio' : 'unknown'),
      fps: f.fps || null,
      hasVideo: f.vcodec && f.vcodec !== 'none',
      hasAudio: f.acodec && f.acodec !== 'none',
      filesize: f.filesize || f.filesize_approx || null,
      note: f.format_note || '',
    }));

  // Resoluções únicas ordenadas (descendente).
  const resolutions = [...new Set(
    normalized.filter((f) => f.hasVideo).map((f) => f.resolution)
  )].sort((a, b) => parseInt(b) - parseInt(a));

  return {
    provider: detectProvider(url),
    title: raw.title,
    duration: raw.duration,        // segundos
    thumbnail: raw.thumbnail,
    uploader: raw.uploader || raw.channel || null,
    resolutions,
    formats: normalized,
  };
}

/**
 * Constrói argumentos yt-dlp para download conforme escolha do usuário.
 * format: 'video' | 'audio'
 * quality: '1080p', '720p', 'best', 'mp3', etc.
 */
function buildFormatSelector(format, quality) {
  if (format === 'audio') {
    return {
      format: 'bestaudio/best',
      extractAudio: true,
      audioFormat: quality && quality !== 'best' ? quality : 'mp3',
      audioQuality: 0,
    };
  }

  // vídeo
  if (!quality || quality === 'best') {
    return { format: 'bv*+ba/best' };
  }
  const height = parseInt(quality);
  if (!Number.isNaN(height)) {
    return { format: `bv*[height<=${height}]+ba/b[height<=${height}]` };
  }
  return { format: 'best' };
}

/**
 * Faz stream do download direto para a resposta HTTP.
 * Usa yt-dlp com "-o -" (stdout) para não gravar em disco.
 */
function streamDownload(url, format, quality, res, filenameBase) {
  const selector = buildFormatSelector(format, quality);
  const isAudio = format === 'audio';
  const ext = isAudio ? (selector.audioFormat || 'mp3') : 'mp4';
  const filename = `${filenameBase}.${ext}`;

  res.setHeader('Content-Type', isAudio ? `audio/${ext}` : 'video/mp4');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="${encodeURIComponent(filename)}"`
  );

  const args = {
    output: '-',
    ...COMMON_OPTS,
    ...selector,
  };
  if (!isAudio) args.mergeOutputFormat = 'mp4';

  const subprocess = youtubedl.exec(url, args, { stdio: ['ignore', 'pipe', 'pipe'] });

  subprocess.stdout.pipe(res);

  subprocess.stderr.on('data', (chunk) => {
    // Log leve; útil para debug de conversão FFmpeg.
    process.stderr.write(chunk);
  });

  subprocess.on('error', (err) => {
    console.error('[yt-dlp] erro:', err);
    if (!res.headersSent) res.status(500).end('Falha no download.');
    else res.end();
  });

  // Aborta o processo se cliente desconectar
  res.on('close', () => {
    if (!subprocess.killed) subprocess.kill('SIGKILL');
  });
}

module.exports = { getInfo, streamDownload };
