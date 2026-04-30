// const express = require("express");
// const router = express.Router();
// const pool = require("../config/db");

// const auth = require("../middleware/auth");
// const logger = require("../middleware/logger");
// const { success, error } = require("../utils/response");

// router.get("/", auth, logger, async (req, res) => {
//   try {
//     const result = await pool.query("SELECT * FROM states");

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

router.get("/", auth, logger, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM states");
    return success(res, result.rows);
  } catch (err) {
    return error(res, err.message);
  }
});

module.exports = router;