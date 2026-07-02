// Bootstrap do Express - mantém este arquivo mínimo.
const path = require('path');
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Frontend estático
app.use(express.static(path.join(__dirname, '..', 'public')));

// API
app.use('/api', apiRoutes);

// Handler de erro genérico
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err);
  res.status(err.status || 500).json({
    error: err.publicMessage || 'Erro interno no servidor.',
  });
});

app.listen(PORT, () => {
  console.log(`\n  Media Downloader rodando em http://localhost:${PORT}\n`);
});
