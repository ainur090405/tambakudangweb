const db = require("../config/db");

// ===================================================
// TRANSAKSI TEBAR BENUR
// ===================================================
exports.getTransaksiBenur = async (req, res) => {
  try {
    const [tambakResults] = await db.query("SELECT * FROM m_tambak ORDER BY id DESC");
    const [benurResults] = await db.query("SELECT * FROM m_benur ORDER BY id DESC");

    const sql = `
      SELECT 
        trx.id,
        trx.jumlah,
        trx.tanggal,
        t.nama_tambak,
        b.jenis_benur,
        b.supplier
      FROM trx_benur trx
      JOIN m_tambak t ON trx.tambak_id = t.id
      JOIN m_benur b ON trx.benur_id = b.id
      ORDER BY trx.tanggal DESC
    `;
    const [trxResults] = await db.query(sql);

    res.render("transaksi/benur", {
      title: "Transaksi Tebar Benur",
      user: req.session.user,
      data: trxResults,
      tambak: tambakResults,
      benur: benurResults,
    });
  } catch (err) {
    console.error("Error getTransaksiBenur:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

exports.addTransaksiBenur = async (req, res) => {
  const { tambak_id, benur_id, jumlah, tanggal } = req.body;
  try {
    await db.query(
      "INSERT INTO trx_benur (tambak_id, benur_id, jumlah, tanggal) VALUES (?, ?, ?, ?)",
      [tambak_id, benur_id, jumlah, tanggal]
    );
    res.redirect("/transaksi/benur");
  } catch (err) {
    console.error("Error addTransaksiBenur:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

exports.deleteTransaksiBenur = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM trx_benur WHERE id = ?", [id]);
    res.redirect("/transaksi/benur");
  } catch (err) {
    console.error("Error deleteTransaksiBenur:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

// ===================================================
// TRANSAKSI PAKAN
// ===================================================
exports.getTransaksiPakan = async (req, res) => {
  try {
    const [tambakResults] = await db.query("SELECT * FROM m_tambak ORDER BY id DESC");
    const [pakanResults] = await db.query("SELECT * FROM m_pakan ORDER BY id DESC");

    const sql = `
      SELECT 
        trx.id,
        trx.tambak_id,
        trx.pakan_id,
        trx.jumlah,
        trx.satuan,
        trx.tanggal,
        t.nama_tambak,
        p.nama_pakan,
        p.produsen
      FROM trx_pakan trx
      JOIN m_tambak t ON trx.tambak_id = t.id
      JOIN m_pakan p ON trx.pakan_id = p.id
      ORDER BY trx.tanggal DESC
    `;
    const [results] = await db.query(sql);

    res.render("transaksi/pakan", {
      title: "Transaksi Pakan",
      user: req.session.user,
      tambak: tambakResults,
      pakan: pakanResults,
      data: results,
    });
  } catch (err) {
    console.error("Error getTransaksiPakan:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

exports.addTransaksiPakan = async (req, res) => {
  const { tambak_id, pakan_id, jumlah, satuan, tanggal } = req.body;
  try {
    await db.query(
      "INSERT INTO trx_pakan (tambak_id, pakan_id, jumlah, satuan, tanggal) VALUES (?, ?, ?, ?, ?)",
      [tambak_id, pakan_id, jumlah, satuan, tanggal]
    );
    res.redirect("/transaksi/pakan");
  } catch (err) {
    console.error("Error addTransaksiPakan:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

exports.deleteTransaksiPakan = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM trx_pakan WHERE id = ?", [id]);
    res.redirect("/transaksi/pakan");
  } catch (err) {
    console.error("Error deleteTransaksiPakan:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

// ===================================================
// TRANSAKSI PANEN
// ===================================================
exports.getTransaksiPanen = async (req, res) => {
  try {
    // Ambil data tambak untuk dropdown
    const [tambakResults] = await db.query("SELECT * FROM m_tambak ORDER BY id DESC");

    // Ambil data panen untuk tabel utama
    const sql = `
      SELECT 
        trx.id,
        trx.tambak_id,
        trx.berat,
        trx.harga,
        trx.tanggal,
        t.nama_tambak
      FROM trx_panen trx
      JOIN m_tambak t ON trx.tambak_id = t.id
      ORDER BY trx.tanggal DESC
    `;
    const [panenResults] = await db.query(sql);

    res.render("transaksi/panen", {
      title: "Transaksi Panen",
      user: req.session.user,
      data: panenResults,
      tambak: tambakResults,
    });
  } catch (err) {
    console.error("Error getTransaksiPanen:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

exports.addTransaksiPanen = async (req, res) => {
  const { tambak_id, berat, harga, tanggal } = req.body;
  try {
    await db.query(
      "INSERT INTO trx_panen (tambak_id, berat, harga, tanggal) VALUES (?, ?, ?, ?)",
      [tambak_id, berat, harga, tanggal]
    );
    res.redirect("/transaksi/panen");
  } catch (err) {
    console.error("Error addTransaksiPanen:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};

exports.deleteTransaksiPanen = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM trx_panen WHERE id = ?", [id]);
    res.redirect("/transaksi/panen");
  } catch (err) {
    console.error("Error deleteTransaksiPanen:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};
