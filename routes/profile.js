const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Contoh route
router.get("/", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/");
  }
  res.render("profile/index", { user: req.session.user });
});

module.exports = router;
