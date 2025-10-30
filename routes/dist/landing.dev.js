"use strict";

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

var express = require("express");

var router = express.Router();

var db = require("../config/db"); // GET /


router.get("/", function _callee(req, res) {
  var _ref, _ref2, rows, produk;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(db.query("\n      SELECT \n        t.id, \n        t.nama_tambak, \n        t.lokasi, \n        t.foto,\n        IFNULL(p.berat, '-') AS berat, \n        IFNULL(DATE_FORMAT(p.tanggal, '%d-%m-%Y'), '-') AS tanggal, \n        u.nama AS petambak, \n        u.no_hp\n      FROM m_tambak t\n      LEFT JOIN trx_panen p ON p.tambak_id = t.id\n      LEFT JOIN users u ON t.user_id = u.id\n      WHERE (p.tanggal IS NULL OR p.tanggal >= DATE_SUB(CURDATE(), INTERVAL 30 DAY))\n      ORDER BY p.tanggal DESC;\n    "));

        case 3:
          _ref = _context.sent;
          _ref2 = _slicedToArray(_ref, 1);
          rows = _ref2[0];
          produk = rows; // Jika kosong, tampilkan 1 data dummy

          if (!produk) {
            produk = [{
              id: 999,
              nama_tambak: "Desa Grujugan",
              lokasi: "Tambak Udang Kec. Gapura, Kab. Sumenep",
              berat: 320,
              tanggal: new Date(),
              petambak: "Pak Matsaini",
              no_hp: "081234567890",
              foto: "/images/udang-default.jpeg"
            }];
          }

          res.render("landing/index", {
            title: "Jaring Emas",
            produk: produk
          });
          _context.next = 15;
          break;

        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](0);
          console.error("Landing error:", _context.t0);
          res.render("landing/index", {
            title: "Jaring Emas",
            produk: [{
              id: 999,
              nama_tambak: "Tambak Udang Kec Gapura",
              lokasi: "Kab. Sumenep",
              berat: 250,
              tanggal: new Date(),
              petambak: "Sistem",
              no_hp: "-",
              foto: "/images/udang-default.jpeg"
            }]
          });

        case 15:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 11]]);
});
router.get("/about", function _callee2(req, res) {
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          res.render("landing/about", {
            title: "Tentang Kami"
          });

        case 1:
        case "end":
          return _context2.stop();
      }
    }
  });
});
router.get("/contact", function _callee3(req, res) {
  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          res.render("landing/contact", {
            title: "Kontak Kami"
          });

        case 1:
        case "end":
          return _context3.stop();
      }
    }
  });
});
module.exports = router;
//# sourceMappingURL=landing.dev.js.map
