const express = require('express');
const router = express.Router();

// Middleware proteksi agar tidak bisa akses tanpa login
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/dashboard');
}

router.get('/', isAuthenticated, (req, res) => {
  res.render('dashboard', { title: 'Dashboard', user: req.session.user });
});

module.exports = router;
