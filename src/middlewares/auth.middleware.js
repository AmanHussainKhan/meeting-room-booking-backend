const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    let token;

    // Check if token exists in headers
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "Not authorized, token missing ❌",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user data to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, invalid token ❌",
    });
  }
};

const authorizeRoles = (...roles)=> {
    return (req,res,next)=>{
        // console.log("Allowed Roles:", roles);
// console.log("User Role From Token:", req.user.role);
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                message:"Access denied. You don't have permission !!"
            })
        }
        next();
    }
}

// exports.module={protect,authorizeRoles}  // WRONG WAY

module.exports = { protect, authorizeRoles }; // RIGHT WAY