
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const {
  sanitize,
  sameOrigin,
  apiLimiter
} = require('./middlewares/security');

// ==========================================
// APLICAÇÃO
// ==========================================

const app = express();

app.disable('x-powered-by');

// Configuração para hospedagem atrás de proxy, como Render
app.set('trust proxy', 1);

// Caminho da pasta pública
const publicPath = path.join(__dirname, '..', 'public');

// ==========================================
// SEGURANÇA
// ==========================================

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: [
          "'self'",
          'https://fonts.googleapis.com'
        ],
        fontSrc: [
          "'self'",
          'https://fonts.gstatic.com'
        ],
        imgSrc: [
          "'self'",
          'data:',
          'https://res.cloudinary.com'
        ],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"]
      }
    }
  })
);

// ==========================================
// MIDDLEWARES
// ==========================================

app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use(sanitize);

// ==========================================
// ROTAS DA API
// ==========================================

app.use('/api', apiLimiter, sameOrigin, routes);

app.use('/api', (req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada.'
  });
});

// ==========================================
// PÁGINAS HTML
// ==========================================

// Tela de login
app.get('/login', (req, res) => {
  res.sendFile(path.join(publicPath, 'login.html'));
});

// Dashboard
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(publicPath, 'dashboard.html'));
});

// ==========================================
// ARQUIVOS PÚBLICOS
// ==========================================

app.use(
  express.static(publicPath, {
    extensions: ['html'],
    index: 'index.html'
  })
);

// ==========================================
// TRATAMENTO DE ERROS
// ==========================================

app.use(errorHandler);

// ==========================================
// EXPORTAÇÃO
// ==========================================

module.exports = app;
