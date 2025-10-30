const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

// =======================================
//  GET /auth/login – halaman login
// =======================================
router.get("/login", (req, res) => {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }

  res.render("auth/login", {
    layout: "layout",
    title: "Login ke Sistem",
    error: null,
  });
});

// =======================================
//  POST /login – proses login
// =======================================
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    // Validasi input kosong
    if (!username || !password) {
      return res.render("auth/login", {
        layout: "layout",
        title: "Login ke Sistem",
        error: "Username dan password wajib diisi.",
      });
    }

    // Cari user berdasarkan username
    User.findByUsername(username, async (err, results) => {
      if (err) {
        console.error("DB error:", err);
        return res.render("auth/login", {
          layout: "layout",
          title: "Login ke Sistem",
          error: "Terjadi kesalahan pada server.",
        });
      }

      if (!results || results.length === 0) {
        return res.render("auth/login", {
          layout: "layout",
          title: "Login ke Sistem",
          error: "User tidak ditemukan.",
        });
      }

      const user = results[0];
      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.render("auth/login", {
          layout: "layout",
          title: "Login ke Sistem",
          error: "Password salah.",
        });
      }

      // Simpan session
      req.session.user = { id: user.id, username: user.username };

      // Redirect ke dashboard
      return res.redirect("/dashboard");
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.render("auth/login", {
      layout: "layout",
      title: "Login ke Sistem",
      error: "Terjadi kesalahan tak terduga.",
    });
  }
});

// =======================================
//  GET /register – halaman register
// =======================================
router.get("/register", (req, res) => {
  res.render("auth/register", {
    layout: "layout",
    title: "Daftar Akun",
    error: null,
  });
});

// =======================================
//  POST /register – proses pendaftaran
// =======================================
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res.render("auth/register", {
        layout: "layout",
        title: "Daftar Akun",
        error: "Semua field wajib diisi.",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    User.create(username, hash, (err) => {
      if (err) {
        console.error("Register error:", err);
        return res.render("auth/register", {
          layout: "layout",
          title: "Daftar Akun",
          error: "Gagal membuat akun. Username mungkin sudah digunakan.",
        });
      }

      // Setelah registrasi sukses, arahkan ke halaman utama "/"
      res.redirect("/");
    });
  } catch (error) {
    console.error("Register error:", error);
    res.render("auth/register", {
      layout: "layout",
      title: "Daftar Akun",
      error: "Terjadi kesalahan tak terduga.",
    });
  }
});

// =======================================
//  GET /logout – keluar dari session
// =======================================
router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
    }
    // Arahkan ke halaman utama setelah logout
    res.redirect("/");
  });
});

module.exports = router;
