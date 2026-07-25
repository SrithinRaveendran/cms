// authMiddleware.js
// this checks if the admin is logged in before letting them access protected routes

const jwt = require('jsonwebtoken');

function protectRoute(req, res, next) {
  // token comes in header like: Authorization: Bearer xxxxxxx
  var authHeader = req.headers.authorization;
  var token;

  if (authHeader && authHeader.startsWith('Bearer')) {
    // split by space and take the second part which is the actual token
    token = authHeader.split(' ')[1];
  }

  // no token = not logged in
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'no token found, please login first'
    });
  }

  // verify the token, if wrong secret or expired it will go to catch
  try {
    var decoded = jwt.verify(token, process.env.JWT_SECRET || 'mysecretkey123');
    req.admin = {
      id: decoded.id,
      username: decoded.username
    };
    next(); // move to next function/route
  } catch (err) {
    console.log(err); // just for debugging, remove later
    return res.status(403).json({
      success: false,
      message: 'token is invalid or expired'
    });
  }
}

module.exports = protectRoute;
