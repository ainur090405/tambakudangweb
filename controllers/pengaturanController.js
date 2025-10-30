const db = require('../config/db');

// ================== User Management ==================
exports.getUsers = (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) throw err;
        res.render('pengaturan/users', { users: results });
    });
};

exports.addUser = (req, res) => {
    const { username, password, role_id } = req.body;
    db.query('INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)', 
        [username, password, role_id], (err) => {
        if (err) throw err;
        res.redirect('/pengaturan/users');
    });
};

exports.deleteUser = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
        if (err) throw err;
        res.redirect('/pengaturan/users');
    });
};

exports.updateUser = (req, res) => {
    const { id } = req.params;
    const { username, role_id } = req.body;
    db.query('UPDATE users SET username = ?, role_id = ? WHERE id = ?', 
        [username, role_id, id], (err) => {
        if (err) throw err;
        res.redirect('/pengaturan/users');
    });
};

// ================== Hak Akses (Role Management) ==================
exports.getRoles = (req, res) => {
    db.query('SELECT * FROM roles', (err, results) => {
        if (err) throw err;
        res.render('pengaturan/roles', { roles: results });
    });
};

exports.addRole = (req, res) => {
    const { role_name } = req.body;
    db.query('INSERT INTO roles (role_name) VALUES (?)', [role_name], (err) => {
        if (err) throw err;
        res.redirect('/pengaturan/roles');
    });
};

exports.deleteRole = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM roles WHERE id = ?', [id], (err) => {
        if (err) throw err;
        res.redirect('/pengaturan/roles');
    });
};

exports.updateRole = (req, res) => {
    const { id } = req.params;
    const { role_name } = req.body;
    db.query('UPDATE roles SET role_name = ? WHERE id = ?', [role_name, id], (err) => {
        if (err) throw err;
        res.redirect('/pengaturan/roles');
    });
};
