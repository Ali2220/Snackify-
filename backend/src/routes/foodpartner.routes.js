const express = require('express');
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const foodPartnerController = require("../controllers/foodpartner.controller");


router.get('/:id', authMiddleware.authFoodPartnerMiddleware, foodPartnerController.getFoodPartnerById);

module.exports = router;