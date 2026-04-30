// function success(res, data, count = null) {
//   return res.json({
//     success: true,
//     count: count !== null ? count : data.length,
//     data,
//     meta: {
//       requestId: "req_" + Date.now(),
//       responseTime: 0,
//       rateLimit: {
//         remaining: 5000,
//         limit: 5000,
//         reset: new Date().toISOString()
//       }
//     }
//   });
// }

// function error(res, message, code = 500) {
//   return res.status(code).json({
//     success: false,
//     error: message
//   });
// }

// module.exports = { success, error };


function success(res, data) {
  return res.json({
    success: true,
    count: data.length,
    data,
    meta: {
      requestId: "req_" + Date.now(),
      responseTime: 0,
      rateLimit: {
        remaining: 5000,
        limit: 5000,
        reset: new Date().toISOString()
      }
    }
  });
}

function error(res, message, code = 500) {
  return res.status(code).json({
    success: false,
    message
  });
}

module.exports = { success, error };