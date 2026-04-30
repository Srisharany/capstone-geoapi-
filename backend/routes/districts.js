// const express = require("express");
// const router = express.Router();
// const pool = require("../config/db");

// const auth = require("../middleware/auth");
// const logger = require("../middleware/logger");
// const { success, error } = require("../utils/response");

// // ✅ /states/:id/districts
// router.get("/state/:id", auth, logger, async (req, res) => {
//   try {
//     const result = await pool.query(
//       "SELECT * FROM districts WHERE state_id = $1",
//       [req.params.id]
//     );

//     return success(res, result.rows);
//   } catch (err) {
//     return error(res, err.message);
//   }
// });

// module.exports = router;


const express = require("express");
const router = express.Router();
const pool = require("../config/db");

const auth = require("../middleware/auth");
const logger = require("../middleware/logger");
const { success, error } = require("../utils/response");

// /v1/districts/state/:id
router.get("/state/:id", auth, logger, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM districts WHERE state_id = $1",
      [req.params.id]
    );

    return success(res, result.rows);
  } catch (err) {
    return error(res, err.message);
  }
});

module.exports = router;