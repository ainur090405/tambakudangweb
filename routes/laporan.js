const express = require("express");
const router = express.Router();
const laporanController = require("../controllers/laporanController");

// =====================
// LAPORAN BENUR
// =====================
router.get("/benur", laporanController.getLaporanBenur);

// =====================
// LAPORAN PAKAN
// =====================
router.get("/pakan", laporanController.getLaporanPakan);

// =====================
// LAPORAN PANEN
// =====================
router.get("/panen", laporanController.getLaporanPanen);

// =====================
// LAPORAN GABUNGAN
// =====================
router.get("/rekap", laporanController.getLaporanRekap);

module.exports = router;
