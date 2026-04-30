// // const express = require("express");
// // const cors = require("cors");
// // require("dotenv").config();

// // const app = express();

// // // ==============================
// // // MIDDLEWARE
// // // ==============================

// // app.use(cors());
// // app.use(express.json());
// // app.use("/v1/usage", require("./routes/usage"));
// // // ==============================
// // // DATABASE CONNECTION CHECK
// // // ==============================

// // const pool = require("./config/db");

// // pool.connect()
// //   .then(() => console.log("✅ PostgreSQL connected successfully"))
// //   .catch(err => console.error("❌ DB Connection Error:", err));

// // // ==============================
// // // ROUTES (API VERSIONING)
// // // ==============================

// // app.use("/v1/states", require("./routes/states"));
// // app.use("/v1/districts", require("./routes/districts"));
// // app.use("/v1/subdistricts", require("./routes/subdistricts"));
// // app.use("/v1/villages", require("./routes/villages"));
// // app.use("/v1/search", require("./routes/search"));
// // app.use("/v1/usage", require("./routes/usage"));

// // // ✅ AUTH ROUTE (IMPORTANT)
// // app.use("/v1/auth", require("./routes/auth"));

// // // ==============================
// // // HEALTH CHECK
// // // ==============================

// // app.get("/", (req, res) => {
// //   res.json({
// //     success: true,
// //     message: "Village API is running 🚀",
// //     version: "v1"
// //   });
// // });

// // // ==============================
// // // 404 HANDLER
// // // ==============================

// // app.use((req, res) => {
// //   res.status(404).json({
// //     success: false,
// //     error: "NOT_FOUND",
// //     message: "Route not found"
// //   });
// // });

// // // ==============================
// // // GLOBAL ERROR HANDLER
// // // ==============================

// // app.use((err, req, res, next) => {
// //   console.error("❌ ERROR:", err.stack);

// //   res.status(500).json({
// //     success: false,
// //     error: "INTERNAL_ERROR",
// //     message: err.message
// //   });
// // });

// // // ==============================
// // // START SERVER
// // // ==============================

// // const PORT = process.env.PORT || 5000;

// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// // });







// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // DB CHECK
// const pool = require("./config/db");
// pool.connect()
//   .then(() => console.log("✅ PostgreSQL connected successfully"))
//   .catch(err => console.error("❌ DB Error:", err));

// // ROUTES
// app.use("/v1/states", require("./routes/states"));
// app.use("/v1/auth", require("./routes/auth"));
// app.use("/v1/usage", require("./routes/usage"));

// // ROOT
// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Village API running 🚀"
//   });
// });

// // 404
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found"
//   });
// });

// const PORT = 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });






















const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = require("./config/db");

pool.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch(err => console.error("DB error:", err));

// ROUTES
app.use("/v1/states", require("./routes/states"));
app.use("/v1/districts", require("./routes/districts"));
app.use("/v1/subdistricts", require("./routes/subdistricts"));
app.use("/v1/villages", require("./routes/villages"));
app.use("/v1/search", require("./routes/search"));
app.use("/v1/auth", require("./routes/auth"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Village API running 🚀"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});