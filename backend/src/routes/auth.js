const express = require('express');
const authCtrl = require('../controllers/authController');
const auth = require('../middlewares/auth');

const router = express.Router();

// Register and login
router.post('/register', authCtrl.register);
router.post('/login', authCtrl.login);
router.post('/change-password', auth, authCtrl.changePassword);

module.exports = router;
