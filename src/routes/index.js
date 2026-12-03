const router = require('express').Router();
const v = require('../validators');
const validate = require('../middlewares/validate');
const { optionalAuth, authenticate, requireRole } = require('../middlewares/auth');
const { authLimiter } = require('../middlewares/security');
const auth = require('../controllers/auth');
const content = require('../controllers/content');
const inter = require('../controllers/interactions');
const misc = require('../controllers/misc');

const admin = [authenticate, requireRole('ADMIN')];

router.get('/health', (_req, res) => res.json({ ok: true }));
router.get('/stats', misc.stats);

// ---- Autenticação
router.post('/auth/register', authLimiter, validate(v.register), auth.register);
router.post('/auth/login', authLimiter, validate(v.login), auth.login);
router.post('/auth/refresh', authLimiter, auth.refresh);
router.post('/auth/logout', auth.logout);
router.get('/auth/me', authenticate, auth.me);
router.patch('/auth/me/theme', authenticate, validate(v.theme), auth.setTheme);

// ---- Conteúdo acadêmico: leitura pública (só publicados), escrita só ADMIN
function mount(path, ctrl, schema) {
  router.get(path, optionalAuth, ctrl.list);
  router.get(`${path}/:idOrSlug`, optionalAuth, ctrl.getOne);
  router.post(path, ...admin, validate(schema), ctrl.create);
  router.put(`${path}/:id`, ...admin, validate(v.partial(schema)), ctrl.update);
  router.delete(`${path}/:id`, ...admin, ctrl.remove);
}
mount('/subjects', content.subjects, v.subject);
mount('/classes', content.classes, v.klass);
mount('/activities', content.activities, v.activity);
mount('/events', content.events, v.event);

// ---- Comentários e curtidas (precisam de conta)
router.get('/comments', optionalAuth, inter.listComments);
router.post('/comments', authenticate, validate(v.commentCreate), inter.createComment);
router.put('/comments/:id', authenticate, validate(v.commentUpdate), inter.updateComment);
router.delete('/comments/:id', authenticate, inter.deleteComment);
router.get('/likes', optionalAuth, validate(v.target, 'query'), inter.getLikes);
router.post('/likes', authenticate, validate(v.target), inter.addLike);
router.delete('/likes', authenticate, validate(v.target, 'query'), inter.removeLike);

// ---- Usuários (ADMIN)
router.get('/users', ...admin, misc.listUsers);
router.patch('/users/:id/status', ...admin, validate(v.userStatus), misc.setUserStatus);

// ---- Solicitações de professores (ADMIN)
router.get('/users/pending-teachers', ...admin, misc.listPendingTeachers);
router.patch('/users/:id/approve', ...admin, misc.approveTeacher);
router.patch('/users/:id/reject', ...admin, misc.rejectTeacher);

// ---- Agenda pessoal privada (ADMIN; qualquer outro papel recebe 403, anônimo 401)
router.use('/agenda', ...admin);
router.get('/agenda', misc.tasks.list);
router.post('/agenda', validate(v.personalTask), misc.tasks.create);
router.put('/agenda/:id', validate(v.partial(v.personalTask)), misc.tasks.update);
router.delete('/agenda/:id', misc.tasks.remove);

module.exports = router;
