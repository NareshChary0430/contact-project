const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");




const validateTokenHandler = asyncHandler(async (req, res, next) => {
  let token;

  // Check if the token is in the Authorization header
  let authHeader = req.headers.authorization || req.headers.Authorization;
  if (authHeader && authHeader.startsWith("Bearer")) {
    token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        res.status(401);
        throw new Error("Unauthorized, token verification failed");
      }
      req.user = decoded.user; // Attach user info to request object
      next(); // Proceed to the next middleware or route handler
    });
  }

  if (!token) {
    res.status(401);
    throw new Error("Unauthorized, no token provided");
  }


});


module.exports = validateTokenHandler;