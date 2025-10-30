const db = require("../config/db");

// Helper: kirim error tanpa menjatuhkan server
function handleError(res, err, view, title, user) {
  console.error("Database Error:", err);
  return res.render(view, {
    title,
    user,
    data: [],
    error: "Terjadi kesalahan pada database. Silakan coba lagi.",
  });
}

// ===================================================
// MASTER TAMBAK
// ===================================================

exports.getTambak = async (req, res) => {
  try {
    const [results] = await db.query('SELECT * FROM m_tambak');
    res.render('master/tambak', { title: "Master Tambak", user: req.session.user, data: results });
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
};

exports.addTambak = async (req, res) => {
  const { nama_tambak, lokasi } = req.body;
  const foto = req.file ? `/uploads/tambak/${req.file.filename}` : null;

  try {
    await db.query(
      "INSERT INTO m_tambak (nama_tambak, lokasi, user_id, foto) VALUES (?, ?, ?, ?)",
      [nama_tambak, lokasi, 1, foto]
    );
    res.redirect("/master/tambak");
  } catch (err) {
    console.error("Error addTambak:", err);
    res.status(500).render("500", {
      title: "Server Error",
      error: err.message,
      user: req.session.user,
    });
  }
};


exports.deleteTambak = async (req, res) => {
  try {
    await db.query('DELETE FROM m_tambak WHERE id = ?', [req.params.id]);
    res.redirect('/master/tambak');
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
};

// ===================================================
// MASTER BENUR
// ===================================================
exports.getBenur = async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM m_benur");
    res.render("master/benur", {
      title: "Master Benur",
      user: req.session.user,
      data: results,
      error: null,
    });
  } catch (err) {
    console.error("Error getBenur:", err);
    res.status(500).render("master/benur", {
      title: "Master Benur",
      user: req.session.user,
      data: [],
      error: "Terjadi kesalahan pada database.",
    });
  }
};

exports.addBenur = async (req, res) => {
  const { jenis_benur, supplier } = req.body;

  if (!jenis_benur) {
    try {
      const [results] = await db.query("SELECT * FROM m_benur");
      return res.render("master/benur", {
        title: "Master Benur",
        user: req.session.user,
        data: results,
        error: "Jenis benur wajib diisi.",
      });
    } catch (err) {
      console.error("Error addBenur (validation):", err);
      return res.status(500).send("Database error");
    }
  }

  try {
    await db.query(
      "INSERT INTO m_benur (jenis_benur, supplier) VALUES (?, ?)",
      [jenis_benur, supplier || null]
    );
    res.redirect("/master/benur");
  } catch (err) {
    console.error("Error addBenur:", err);
    res.status(500).render("master/benur", {
      title: "Master Benur",
      user: req.session.user,
      data: [],
      error: "Gagal menambahkan data benur.",
    });
  }
};

exports.deleteBenur = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM m_benur WHERE id = ?", [id]);
    res.redirect("/master/benur");
  } catch (err) {
    console.error("Error deleteBenur:", err);
    res.status(500).render("master/benur", {
      title: "Master Benur",
      user: req.session.user,
      data: [],
      error: "Gagal menghapus data benur.",
    });
  }
};

// ===================================================
// MASTER PAKAN
// ===================================================
exports.getPakan = async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM m_pakan");
    res.render("master/pakan", {
      title: "Master Pakan",
      user: req.session.user,
      data: results,
      error: null,
    });
  } catch (err) {
    console.error("Error getPakan:", err);
    res.status(500).render("master/pakan", {
      title: "Master Pakan",
      user: req.session.user,
      data: [],
      error: "Terjadi kesalahan pada database.",
    });
  }
};

exports.addPakan = async (req, res) => {
  const { nama_pakan, produsen } = req.body;

  if (!nama_pakan) {
    try {
      const [results] = await db.query("SELECT * FROM m_pakan");
      return res.render("master/pakan", {
        title: "Master Pakan",
        user: req.session.user,
        data: results,
        error: "Nama pakan wajib diisi.",
      });
    } catch (err) {
      console.error("Error addPakan (validation):", err);
      return res.status(500).send("Database error");
    }
  }

  try {
    await db.query(
      "INSERT INTO m_pakan (nama_pakan, produsen) VALUES (?, ?)",
      [nama_pakan, produsen || null]
    );
    res.redirect("/master/pakan");
  } catch (err) {
    console.error("Error addPakan:", err);
    res.status(500).render("master/pakan", {
      title: "Master Pakan",
      user: req.session.user,
      data: [],
      error: "Gagal menambahkan data pakan.",
    });
  }
};

exports.deletePakan = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM m_pakan WHERE id = ?", [id]);
    res.redirect("/master/pakan");
  } catch (err) {
    console.error("Error deletePakan:", err);
    res.status(500).render("master/pakan", {
      title: "Master Pakan",
      user: req.session.user,
      data: [],
      error: "Gagal menghapus data pakan.",
    });
  }
};

