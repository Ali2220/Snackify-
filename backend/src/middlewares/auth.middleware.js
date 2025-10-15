const foodPartnerModel = require("../models/foodpartner.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access",
    });
  }

  try {
    // humne jwt.sign ke wqt id store krayi thi...
    const decoded = jwt.verify(req.cookies.token, process.env.JWT_SECRET);

    // humne foodpartner ko dhonda, on the basis of that id.
    const foodpartner = await foodPartnerModel.findById(decoded.id);

    // phr aus foodpartner ka data (email, name, _id etc) ko humne req.foodPartner mai rkh dia.
    req.foodPartner = foodpartner;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token!",
    });
  }
}

async function authUSerMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access",
    });
  }
  try {
    const decoded = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token!",
    });
  }
}

module.exports = { authFoodPartnerMiddleware, authUSerMiddleware };
