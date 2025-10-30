// app.js (refactored)
const express = require("express");
const path = require("path");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");

const app = express();
const PORT = process.env.PORT || 3000;

// --- util: safe require for routes (prevents crash if a route file has error) ---
function safeRequireRoute(p) {
  try {
    const mod = require(p);
    // If module looks like an express Router or middleware (has .use) or is a function, return it
    if (typeof mod === "function" || (mod && typeof mod.use === "function")) {
      return mod;
    }
    // If module exports default
    if (mod && typeof mod.default !== "undefined") {
      if (typeof mod.default === "function" || (mod.default && typeof mod.default.use === "function")) {
        return mod.default;
      }
    }
    console.warn(`Warning: route ${p} did not export a Router/middleware. Using empty router as fallback.`);
  } catch (err) {
    console.warn(`Warning: failed to load route ${p}: ${err.message}`);
  }
  return express.Router(); // fallback empty router
}

// --------------------
// Basic middleware
// --------------------
app.use(express.static(path.join(__dirname, "public"))); // static first is fine
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View engine + layouts
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);

// Session (simple config; change for production)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secretTambak", // change in production
    cookie: {
      maxAge: 120 * 60 * 1000 // 1 hour in milliseconds
    },
    resave: false,
    saveUninitialized: false,
    //cookie: { secure: false }, // set secure:true when using HTTPS
  })
);

// Global locals for views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.title = res.locals.title || "Jaring Emas";
  next();
});

// --------------------
// Load & mount routes (safe)
// --------------------
const authRoutes = safeRequireRoute("./routes/auth");
const dashboardRoutes = safeRequireRoute("./routes/dashboard");
const masterRoutes = safeRequireRoute("./routes/master");
const transaksiRoutes = safeRequireRoute("./routes/transaksi");
const laporanRoutes = safeRequireRoute("./routes/laporan");
const profileRoutes = safeRequireRoute("./routes/profile");
const pengaturanRoutes = safeRequireRoute("./routes/pengaturan");
const landingRoutes = require("./routes/landing");

// mount routes
app.use("/", landingRoutes);
app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/master", masterRoutes);
app.use("/transaksi", transaksiRoutes);
app.use("/laporan", laporanRoutes);
app.use("/profile", profileRoutes);
app.use("/pengaturan", pengaturanRoutes);

// This is fallback if no other handler served "/".
app.get("/", (req, res) => {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }
  return res.render("landing/index", { title: "Selamat Datang di Jaring Emas" });
});

// 404 handler
app.use((req, res) => {
  res.status(404);
  const accepts = req.accepts(['html', 'json', 'txt']);
  if (accepts === 'html') {
    return res.render('404', { title: 'Halaman Tidak Ditemukan' });
  } else if (accepts === 'json') {
    return res.json({ error: 'Not Found' });
  } else {
    return res.type('txt').send('Not Found');
  }
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500);
  // If app is rendered pages:
  if (req.accepts("html")) {
    return res.render("500", { title: "Server Error", error: err.message || "Internal Server Error" });
  }
  if (req.accepts("json")) {
    return res.json({ error: err.message || "Internal Server Error" });
  }
  return res.type("txt").send(err.message || "Internal Server Error");
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});