"use strict";

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

var db = require("../config/db"); // Helper: kirim error tanpa menjatuhkan server


function handleError(res, err, view, title, user) {
  console.error("Database Error:", err);
  return res.render(view, {
    title: title,
    user: user,
    data: [],
    error: "Terjadi kesalahan pada database. Silakan coba lagi."
  });
} // ===================================================
// MASTER TAMBAK
// ===================================================


exports.getTambak = function _callee(req, res) {
  var _ref, _ref2, results;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(db.query('SELECT * FROM m_tambak'));

        case 3:
          _ref = _context.sent;
          _ref2 = _slicedToArray(_ref, 1);
          results = _ref2[0];
          res.render('master/tambak', {
            title: "Master Tambak",
            user: req.session.user,
            data: results
          });
          _context.next = 13;
          break;

        case 9:
          _context.prev = 9;
          _context.t0 = _context["catch"](0);
          console.error(_context.t0);
          res.status(500).send("Database error");

        case 13:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 9]]);
};

exports.addTambak = function _callee2(req, res) {
  var _req$body, nama_tambak, lokasi, foto;

  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _req$body = req.body, nama_tambak = _req$body.nama_tambak, lokasi = _req$body.lokasi;
          foto = req.file ? "/uploads/tambak/".concat(req.file.filename) : null;
          _context2.prev = 2;
          _context2.next = 5;
          return regeneratorRuntime.awrap(db.query("INSERT INTO m_tambak (nama_tambak, lokasi, user_id, foto) VALUES (?, ?, ?, ?)", [nama_tambak, lokasi, 1, foto]));

        case 5:
          res.redirect("/master/tambak");
          _context2.next = 12;
          break;

        case 8:
          _context2.prev = 8;
          _context2.t0 = _context2["catch"](2);
          console.error("Error addTambak:", _context2.t0);
          res.status(500).render("500", {
            title: "Server Error",
            error: _context2.t0.message,
            user: req.session.user
          });

        case 12:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[2, 8]]);
};

exports.deleteTambak = function _callee3(req, res) {
  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(db.query('DELETE FROM m_tambak WHERE id = ?', [req.params.id]));

        case 3:
          res.redirect('/master/tambak');
          _context3.next = 10;
          break;

        case 6:
          _context3.prev = 6;
          _context3.t0 = _context3["catch"](0);
          console.error(_context3.t0);
          res.status(500).send("Database error");

        case 10:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 6]]);
}; // ===================================================
// MASTER BENUR
// ===================================================


exports.getBenur = function _callee4(req, res) {
  var _ref3, _ref4, results;

  return regeneratorRuntime.async(function _callee4$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 3;
          return regeneratorRuntime.awrap(db.query("SELECT * FROM m_benur"));

        case 3:
          _ref3 = _context4.sent;
          _ref4 = _slicedToArray(_ref3, 1);
          results = _ref4[0];
          res.render("master/benur", {
            title: "Master Benur",
            user: req.session.user,
            data: results,
            error: null
          });
          _context4.next = 13;
          break;

        case 9:
          _context4.prev = 9;
          _context4.t0 = _context4["catch"](0);
          console.error("Error getBenur:", _context4.t0);
          res.status(500).render("master/benur", {
            title: "Master Benur",
            user: req.session.user,
            data: [],
            error: "Terjadi kesalahan pada database."
          });

        case 13:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 9]]);
};

exports.addBenur = function _callee5(req, res) {
  var _req$body2, jenis_benur, supplier, _ref5, _ref6, results;

  return regeneratorRuntime.async(function _callee5$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _req$body2 = req.body, jenis_benur = _req$body2.jenis_benur, supplier = _req$body2.supplier;

          if (jenis_benur) {
            _context5.next = 15;
            break;
          }

          _context5.prev = 2;
          _context5.next = 5;
          return regeneratorRuntime.awrap(db.query("SELECT * FROM m_benur"));

        case 5:
          _ref5 = _context5.sent;
          _ref6 = _slicedToArray(_ref5, 1);
          results = _ref6[0];
          return _context5.abrupt("return", res.render("master/benur", {
            title: "Master Benur",
            user: req.session.user,
            data: results,
            error: "Jenis benur wajib diisi."
          }));

        case 11:
          _context5.prev = 11;
          _context5.t0 = _context5["catch"](2);
          console.error("Error addBenur (validation):", _context5.t0);
          return _context5.abrupt("return", res.status(500).send("Database error"));

        case 15:
          _context5.prev = 15;
          _context5.next = 18;
          return regeneratorRuntime.awrap(db.query("INSERT INTO m_benur (jenis_benur, supplier) VALUES (?, ?)", [jenis_benur, supplier || null]));

        case 18:
          res.redirect("/master/benur");
          _context5.next = 25;
          break;

        case 21:
          _context5.prev = 21;
          _context5.t1 = _context5["catch"](15);
          console.error("Error addBenur:", _context5.t1);
          res.status(500).render("master/benur", {
            title: "Master Benur",
            user: req.session.user,
            data: [],
            error: "Gagal menambahkan data benur."
          });

        case 25:
        case "end":
          return _context5.stop();
      }
    }
  }, null, null, [[2, 11], [15, 21]]);
};

exports.deleteBenur = function _callee6(req, res) {
  var id;
  return regeneratorRuntime.async(function _callee6$(_context6) {
    while (1) {
      switch (_context6.prev = _context6.next) {
        case 0:
          id = req.params.id;
          _context6.prev = 1;
          _context6.next = 4;
          return regeneratorRuntime.awrap(db.query("DELETE FROM m_benur WHERE id = ?", [id]));

        case 4:
          res.redirect("/master/benur");
          _context6.next = 11;
          break;

        case 7:
          _context6.prev = 7;
          _context6.t0 = _context6["catch"](1);
          console.error("Error deleteBenur:", _context6.t0);
          res.status(500).render("master/benur", {
            title: "Master Benur",
            user: req.session.user,
            data: [],
            error: "Gagal menghapus data benur."
          });

        case 11:
        case "end":
          return _context6.stop();
      }
    }
  }, null, null, [[1, 7]]);
}; // ===================================================
// MASTER PAKAN
// ===================================================


exports.getPakan = function _callee7(req, res) {
  var _ref7, _ref8, results;

  return regeneratorRuntime.async(function _callee7$(_context7) {
    while (1) {
      switch (_context7.prev = _context7.next) {
        case 0:
          _context7.prev = 0;
          _context7.next = 3;
          return regeneratorRuntime.awrap(db.query("SELECT * FROM m_pakan"));

        case 3:
          _ref7 = _context7.sent;
          _ref8 = _slicedToArray(_ref7, 1);
          results = _ref8[0];
          res.render("master/pakan", {
            title: "Master Pakan",
            user: req.session.user,
            data: results,
            error: null
          });
          _context7.next = 13;
          break;

        case 9:
          _context7.prev = 9;
          _context7.t0 = _context7["catch"](0);
          console.error("Error getPakan:", _context7.t0);
          res.status(500).render("master/pakan", {
            title: "Master Pakan",
            user: req.session.user,
            data: [],
            error: "Terjadi kesalahan pada database."
          });

        case 13:
        case "end":
          return _context7.stop();
      }
    }
  }, null, null, [[0, 9]]);
};

exports.addPakan = function _callee8(req, res) {
  var _req$body3, nama_pakan, produsen, _ref9, _ref10, results;

  return regeneratorRuntime.async(function _callee8$(_context8) {
    while (1) {
      switch (_context8.prev = _context8.next) {
        case 0:
          _req$body3 = req.body, nama_pakan = _req$body3.nama_pakan, produsen = _req$body3.produsen;

          if (nama_pakan) {
            _context8.next = 15;
            break;
          }

          _context8.prev = 2;
          _context8.next = 5;
          return regeneratorRuntime.awrap(db.query("SELECT * FROM m_pakan"));

        case 5:
          _ref9 = _context8.sent;
          _ref10 = _slicedToArray(_ref9, 1);
          results = _ref10[0];
          return _context8.abrupt("return", res.render("master/pakan", {
            title: "Master Pakan",
            user: req.session.user,
            data: results,
            error: "Nama pakan wajib diisi."
          }));

        case 11:
          _context8.prev = 11;
          _context8.t0 = _context8["catch"](2);
          console.error("Error addPakan (validation):", _context8.t0);
          return _context8.abrupt("return", res.status(500).send("Database error"));

        case 15:
          _context8.prev = 15;
          _context8.next = 18;
          return regeneratorRuntime.awrap(db.query("INSERT INTO m_pakan (nama_pakan, produsen) VALUES (?, ?)", [nama_pakan, produsen || null]));

        case 18:
          res.redirect("/master/pakan");
          _context8.next = 25;
          break;

        case 21:
          _context8.prev = 21;
          _context8.t1 = _context8["catch"](15);
          console.error("Error addPakan:", _context8.t1);
          res.status(500).render("master/pakan", {
            title: "Master Pakan",
            user: req.session.user,
            data: [],
            error: "Gagal menambahkan data pakan."
          });

        case 25:
        case "end":
          return _context8.stop();
      }
    }
  }, null, null, [[2, 11], [15, 21]]);
};

exports.deletePakan = function _callee9(req, res) {
  var id;
  return regeneratorRuntime.async(function _callee9$(_context9) {
    while (1) {
      switch (_context9.prev = _context9.next) {
        case 0:
          id = req.params.id;
          _context9.prev = 1;
          _context9.next = 4;
          return regeneratorRuntime.awrap(db.query("DELETE FROM m_pakan WHERE id = ?", [id]));

        case 4:
          res.redirect("/master/pakan");
          _context9.next = 11;
          break;

        case 7:
          _context9.prev = 7;
          _context9.t0 = _context9["catch"](1);
          console.error("Error deletePakan:", _context9.t0);
          res.status(500).render("master/pakan", {
            title: "Master Pakan",
            user: req.session.user,
            data: [],
            error: "Gagal menghapus data pakan."
          });

        case 11:
        case "end":
          return _context9.stop();
      }
    }
  }, null, null, [[1, 7]]);
};
//# sourceMappingURL=masterController.dev.js.map
