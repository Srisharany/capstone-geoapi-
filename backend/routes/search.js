// const express = require("express");
// const router = express.Router();
// const pool = require("../config/db");

// const auth = require("../middleware/auth");
// const logger = require("../middleware/logger");
// const { success, error } = require("../utils/response");

// router.get("/", auth, logger, async (req, res) => {
//   try {
//     const { q } = req.query;

//     if (!q || q.length < 2) {
//       return error(res, "Query too short", 400);
//     }

//     const result = await pool.query(`
//       SELECT v.village_id, v.village_name,
//              sd.subdistrict_name,
//              d.district_name,
//              s.state_name
//       FROM villages v
//       JOIN sub_districts sd ON v.subdistrict_id = sd.subdistrict_id
//       JOIN districts d ON sd.district_id = d.district_id
//       JOIN states s ON d.state_id = s.state_id
//       WHERE v.village_name ILIKE $1
//       LIMIT 10
//     `, [`%${q}%`]);

//     const formatted = result.rows.map(v => ({
//       value: v.village_id,
//       label: v.village_name,
//       fullAddress: `${v.village_name}, ${v.subdistrict_name}, ${v.district_name}, ${v.state_name}, India`,
//       hierarchy: {
//         village: v.village_name,
//         subDistrict: v.subdistrict_name,
//         district: v.district_name,
//         state: v.state_name,
//         country: "India"
//       }
//     }));

//     return success(res, formatted);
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

router.get("/", auth, logger, async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return error(res, "Query too short", 400);
    }

    const result = await pool.query(`
      SELECT v.village_id, v.village_name,
             sd.subdistrict_name,
             d.district_name,
             s.state_name
      FROM villages v
      JOIN sub_districts sd ON v.subdistrict_id = sd.subdistrict_id
      JOIN districts d ON sd.district_id = d.district_id
      JOIN states s ON d.state_id = s.state_id
      WHERE v.village_name ILIKE $1
      LIMIT 10
    `, [`%${q}%`]);

    const formatted = result.rows.map(v => ({
      value: v.village_id,
      label: v.village_name,
      fullAddress: `${v.village_name}, ${v.subdistrict_name}, ${v.district_name}, ${v.state_name}, India`,
      hierarchy: {
        village: v.village_name,
        subDistrict: v.subdistrict_name,
        district: v.district_name,
        state: v.state_name,
        country: "India"
      }
    }));

    return success(res, formatted);

  } catch (err) {
    return error(res, err.message);
  }
});

module.exports = router;