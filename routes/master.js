const express = require("express");
const router = express.Router();
const masterController = require("../controllers/masterController");

// =====================
// MIDDLEWARE LOGIN CHECK
// (opsional, untuk mencegah akses tanpa login)
// =====================
function isAuthenticated(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  res.redirect("/auth/login");
}

// =====================
// MASTER TAMBAK
// =====================

const multer = require('multer');
const path = require('path');

// Konfigurasi penyimpanan file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/tambak'); // folder penyimpanan
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // nama unik
  }
});

const upload = multer({ storage: storage });
router.get("/tambak", isAuthenticated, masterController.getTambak);
router.post("/tambak/add", isAuthenticated, upload.single('foto'), masterController.addTambak);
router.post("/tambak/delete/:id", isAuthenticated, masterController.deleteTambak);

// =====================
// MASTER BENUR
// =====================
router.get("/benur", isAuthenticated, masterController.getBenur);
router.post("/benur/add", isAuthenticated, masterController.addBenur);
router.post("/benur/delete/:id", isAuthenticated, masterController.deleteBenur);

// =====================
// MASTER PAKAN
// =====================
router.get("/pakan", isAuthenticated, masterController.getPakan);
router.post("/pakan/add", isAuthenticated, masterController.addPakan);
router.post("/pakan/delete/:id", isAuthenticated, masterController.deletePakan);

// =====================
// DEFAULT EXPORT
// =====================
module.exports = router;
