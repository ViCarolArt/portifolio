const router = require('express').Router();
const path = require('path');

const v = require('../validators');
const validate = require('../middlewares/validate');

const {
  optionalAuth,
  authenticate,
  requireRole
} = require('../middlewares/auth');

const { authLimiter } = require('../middlewares/security');

const auth = require('../controllers/auth');
const content = require('../controllers/content');
const inter = require('../controllers/interactions');
const misc = require('../controllers/misc');

const admin = [authenticate, requireRole('ADMIN')];

/* =========================================
   PÁGINAS DO PORTFÓLIO
========================================= */

// Formação Acadêmica
router.get('/formacao', (_req, res) => {
  res.sendFile(
    path.resolve(process.cwd(), 'public', 'formacao', 'index.html')
  );
});

/* =========================================
   STATUS E ESTATÍSTICAS
========================================= */

router.get('/health', (_req, res) => {
  res.json({ ok: true });
});

router.get('/stats', misc.stats);

/* =========================================
   AUTENTICAÇÃO
========================================= */

router.post(
  '/auth/register',
  authLimiter,
  validate(v.register),
  auth.register
);

router.post(
  '/auth/login',
  authLimiter,
  validate(v.login),
  auth.login
);

router.post(
  '/auth/refresh',
  authLimiter,
  auth.refresh
);

router.post('/auth/logout', auth.logout);

router.get(
  '/auth/me',
  authenticate,
  auth.me
);

router.patch(
  '/auth/me/theme',
  authenticate,
  validate(v.theme),
  auth.setTheme
);

/* =========================================
   CONTEÚDO ACADÊMICO
========================================= */

function mount(routePath, controller, schema) {
  router.get(
    routePath,
    optionalAuth,
    controller.list
  );

  router.get(
    `${routePath}/:idOrSlug`,
    optionalAuth,
    controller.getOne
  );

  router.post(
    routePath,
    ...admin,
    validate(schema),
    controller.create
  );

  router.put(
    `${routePath}/:id`,
    ...admin,
    validate(v.partial(schema)),
    controller.update
  );

  router.delete(
    `${routePath}/:id`,
    ...admin,
    controller.remove
  );
}

mount('/subjects', content.subjects, v.subject);
mount('/classes', content.classes, v.klass);
mount('/activities', content.activities, v.activity);
mount('/events', content.events, v.event);

/* =========================================
   COMENTÁRIOS
========================================= */

router.get(
  '/comments',
  optionalAuth,
  inter.listComments
);

router.post(
  '/comments',
  authenticate,
  validate(v.commentCreate),
  inter.createComment
);

router.put(
  '/comments/:id',
  authenticate,
  validate(v.commentUpdate),
  inter.updateComment
);

router.delete(
  '/comments/:id',
  authenticate,
  inter.deleteComment
);

/* =========================================
   CURTIDAS
========================================= */

router.get(
  '/likes',
  optionalAuth,
  validate(v.target, 'query'),
  inter.getLikes
);

router.post(
  '/likes',
  authenticate,
  validate(v.target),
  inter.addLike
);

router.delete(
  '/likes',
  authenticate,
  validate(v.target, 'query'),
  inter.removeLike
);

/* =========================================
   USUÁRIOS — ADMIN
   (Ordem importa: rotas específicas primeiro, genéricas depois)
========================================= */

// 1. Rotas específicas (sem :id na frente)
router.get(
  '/users',
  ...admin,
  misc.listUsers
);

router.get(
  '/users/pending-teachers',
  ...admin,
  misc.listPendingTeachers
);

// 2. Rotas com :id e sufixo específico
router.patch(
  '/users/:id/status',
  ...admin,
  validate(v.userStatus),
  misc.setUserStatus
);

router.patch(
  '/users/:id/password',
  ...admin,
  misc.updateUserPassword
);

router.patch(
  '/users/:id/approve',
  ...admin,
  misc.approveTeacher
);

router.patch(
  '/users/:id/reject',
  ...admin,
  misc.rejectTeacher
);

// 3. Rotas genéricas de :id por último
router.delete(
  '/users/:id',
  ...admin,
  misc.deleteUser
);

/* =========================================
   AGENDA PESSOAL — SOMENTE ADMIN
========================================= */

router.use('/agenda', ...admin);

router.get(
  '/agenda',
  misc.tasks.list
);

router.post(
  '/agenda',
  validate(v.personalTask),
  misc.tasks.create
);

router.put(
  '/agenda/:id',
  validate(v.partial(v.personalTask)),
  misc.tasks.update
);

router.delete(
  '/agenda/:id',
  misc.tasks.remove
);

module.exports = router;
