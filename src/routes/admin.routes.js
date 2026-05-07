const express = require('express');
const { adminLogin, adminDashboard, adminLogout } = require('../controllers/admin.controller');
const { auth } = require('../middlewares/auth.middleware');
const router = express.Router();

router.post('/login', adminLogin);
router.get('/dashboard', auth, adminDashboard);
router.get('/logout', auth, adminLogout);

module.exports = router;