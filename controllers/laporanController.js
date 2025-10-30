const db = require("../config/db");

// =====================
// LAPORAN BENUR
// =====================
exports.getLaporanBenur = (req, res) => {
  db.query("SELECT * FROM transaksi_benur ORDER BY tanggal DESC", (err, results) => {
    if (err) throw err;
    res.render("laporan/benur", { 
      title: "Laporan Benur", 
      user: req.session.user, 
      data: results 
    });
  });
};

// =====================
// LAPORAN PAKAN
// =====================
exports.getLaporanPakan = (req, res) => {
  db.query("SELECT * FROM transaksi_pakan ORDER BY tanggal DESC", (err, results) => {
    if (err) throw err;
    res.render("laporan/pakan", { 
      title: "Laporan Pakan", 
      user: req.session.user, 
      data: results 
    });
  });
};

// =====================
// LAPORAN PANEN
// =====================
exports.getLaporanPanen = (req, res) => {
  db.query("SELECT * FROM transaksi_panen ORDER BY tanggal DESC", (err, results) => {
    if (err) throw err;
    res.render("laporan/panen", { 
      title: "Laporan Panen", 
      user: req.session.user, 
      data: results 
    });
  });
};

// =====================
// LAPORAN REKAP
// =====================
exports.getLaporanRekap = (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM transaksi_benur) AS total_benur,
      (SELECT SUM(jumlah) FROM transaksi_pakan) AS total_pakan,
      (SELECT SUM(berat) FROM transaksi_panen) AS total_panen,
      (SELECT SUM(berat * harga) FROM transaksi_panen) AS total_pendapatan
  `;
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render("laporan/rekap", { 
      title: "Laporan Rekap", 
      user: req.session.user, 
      data: results[0] 
    });
  });
};
