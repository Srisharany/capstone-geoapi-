const pool = require("../config/db");

module.exports = async (req, res, next) => {
  try {
    console.log("HEADERS RECEIVED:", req.headers); // debug

    const apiKey =
      req.headers["x-api-key"] ||
      req.headers["X-API-Key"];

    if (!apiKey) {
      return res.status(401).json({
        success: false,
        message: "API key required"
      });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE api_key = $1",
      [apiKey]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Invalid API key"
      });
    }

    req.user = result.rows[0];

    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};