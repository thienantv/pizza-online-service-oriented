const express = require('express');
const bannersCtrl = require('../controllers/bannersController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/', auth, bannersCtrl.create);
router.get('/', bannersCtrl.list);
router.get('/active', bannersCtrl.listActive);
router.get('/:id', bannersCtrl.getOne);
router.put('/:id', auth, bannersCtrl.update);
router.delete('/:id', auth, bannersCtrl.remove);

module.exports = router;
