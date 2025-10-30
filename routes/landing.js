const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET /
router.get("/", async (req, res) => {
  try {
    // Ambil data dari database (misal tabel `tambak`)
    const [rows] = await db.query(`
      SELECT 
        t.id, 
        t.nama_tambak, 
        t.lokasi, 
        t.foto,
        IFNULL(p.berat, '-') AS berat, 
        IFNULL(DATE_FORMAT(p.tanggal, '%d-%m-%Y'), '-') AS tanggal, 
        u.nama AS petambak, 
        u.no_hp
      FROM m_tambak t
      LEFT JOIN trx_panen p ON p.tambak_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
      WHERE (p.tanggal IS NULL OR p.tanggal >= DATE_SUB(CURDATE(), INTERVAL 30 DAY))
      ORDER BY p.tanggal DESC;
    `);

    let produk = rows;

    // Jika kosong, tampilkan 1 data dummy
    if (!produk) {
      produk = [
        {
          id: 999,
          nama_tambak: "Desa Grujugan",
          lokasi: "Tambak Udang Kec. Gapura, Kab. Sumenep",
          berat: 320,
          tanggal: new Date(),
          petambak: "Pak Matsaini",
          no_hp: "081234567890",
          foto: "/images/udang-default.jpeg",
        },
      ];
    }

    res.render("landing/index", {
      title: "Jaring Emas",
      produk,
    });
  } catch (err) {
    console.error("Landing error:", err);
    res.render("landing/index", {
      title: "Jaring Emas",
      produk: [
        {
          id: 999,
          nama_tambak: "Tambak Udang Kec Gapura",
          lokasi: "Kab. Sumenep",
          berat: 250,
          tanggal: new Date(),
          petambak: "Sistem",
          no_hp: "-",
          foto: "/images/udang-default.jpeg",
        },
      ],
    });
  }
});


router.get("/about", async (req, res) => {
    res.render("landing/about", {
      title: "Tentang Kami",
    });
});

router.get("/contact", async (req, res) => {
    res.render("landing/contact", {
      title: "Kontak Kami",
    });
});

module.exports = router;
