// const express = require("express");
// const router = express.Router();
// const pool = require("../config/db");
// const auth = require("../middleware/auth");
// const logger = require("../middleware/logger");

// router.get("/", auth, logger, async (req, res) => {
//   const start = Date.now();

//   try {
//     const { district_id } = req.query;

//     if (!district_id) {
//       return res.status(400).json({
//         success: false,
//         error: "INVALID_QUERY",
//         message: "district_id is required"
//       });
//     }

//     const result = await pool.query(
//       "SELECT * FROM sub_districts WHERE district_id = $1 ORDER BY subdistrict_name",
//       [district_id]
//     );

//     res.json({
//       success: true,
//       count: result.rows.length,
//       data: result.rows,
//       meta: {
//         requestId: "req_" + Date.now(),
//         responseTime: Date.now() - start
//       }
//     });

//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       error: "INTERNAL_ERROR",
//       message: err.message
//     });
//   }
// });

// module.exports = router;


const express = require("express");
const router = express.Router();
const pool = require("../config/db");

const auth = require("../middleware/auth");
const logger = require("../middleware/logger");
const { success, error } = require("../utils/response");

// /v1/subdistricts/district/:id
router.get("/district/:id", auth, logger, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM sub_districts WHERE district_id = $1",
      [req.params.id]
    );

    return success(res, result.rows);
  } catch (err) {
    return error(res, err.message);
  }
});

module.exports = router;