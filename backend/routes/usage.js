// const express = require("express");
// const router = express.Router();
// const pool = require("../config/db");
// const auth = require("../middleware/auth");

// router.get("/", auth, async (req, res) => {
//   try {
//     const result = await pool.query(
//       "SELECT COUNT(*) as total FROM api_logs WHERE user_id = $1",
//       [req.user.user_id]
//     );

//     res.json({
//       success: true,
//       total: result.rows[0].total
//     });

//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       error: err.message
//     });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const auth = require("../middleware/auth");

// TOTAL USAGE
router.get("/", auth, async (req, res) => {
  try {
    const total = await pool.query(
      "SELECT COUNT(*) FROM api_logs WHERE user_id=$1",
      [req.user.user_id]
    );

    const daily = await pool.query(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM api_logs
      WHERE user_id=$1
      GROUP BY date
      ORDER BY date DESC
      LIMIT 7
    `, [req.user.user_id]);

    res.json({
      success: true,
      total: total.rows[0].count,
      daily: daily.rows.reverse()
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;