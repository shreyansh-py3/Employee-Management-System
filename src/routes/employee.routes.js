const express = require('express');
const { addEmployee, viewEmployees, editEmployee, deleteEmployee, showEditForm, showAddForm } = require('../controllers/employee.controller');
const { auth } = require('../middlewares/auth.middleware');
const router = express.Router();

router.get('/', auth, viewEmployees);
router.get('/new', auth, showAddForm);
router.get('/add-form', auth, showAddForm);
router.post('/add', auth, addEmployee);
router.get('/view', auth, viewEmployees);
router.get('/edit/:id', auth, showEditForm);
router.post('/edit/:id', auth, editEmployee);
router.get('/delete/:id', auth, deleteEmployee);

module.exports = router;