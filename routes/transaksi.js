const express = require("express");
const router = express.Router();
const transaksiController = require("../controllers/transaksiController");
const db = require("../config/db");

// =====================
// TRANSAKSI TABAR BENUR
// =====================
router.get("/benur", transaksiController.getTransaksiBenur);
router.post("/benur/add", transaksiController.addTransaksiBenur);
router.post("/benur/delete/:id", transaksiController.deleteTransaksiBenur);

// =====================
// TRANSAKSI PAKAN
// =====================
router.get("/pakan", transaksiController.getTransaksiPakan);
router.post("/pakan/add", transaksiController.addTransaksiPakan);
router.post("/pakan/delete/:id", transaksiController.deleteTransaksiPakan);

// =====================
// TRANSAKSI PANEN
// =====================
router.get("/panen", transaksiController.getTransaksiPanen);
router.post("/panen/add", transaksiController.addTransaksiPanen);
router.post("/panen/delete/:id", transaksiController.deleteTransaksiPanen);

module.exports = router;
