const express = require('express');
const router = express.Router();
const pengaturanController = require('../controllers/pengaturanController');

// User Management
router.get('/users', pengaturanController.getUsers);
router.post('/users/add', pengaturanController.addUser);
router.post('/users/delete/:id', pengaturanController.deleteUser);
router.post('/users/update/:id', pengaturanController.updateUser);

// Hak Akses (Role Management)
router.get('/roles', pengaturanController.getRoles);
router.post('/roles/add', pengaturanController.addRole);
router.post('/roles/delete/:id', pengaturanController.deleteRole);
router.post('/roles/update/:id', pengaturanController.updateRole);

module.exports = router;
