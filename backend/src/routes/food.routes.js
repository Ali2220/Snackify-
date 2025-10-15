const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const foodController = require("../controllers/food.controller");
const upload = require("../config/video.upload");

// POST /api/food/ [protected]
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFoodItem
);

// GET /api/food/ [protected]
router.get("/", authMiddleware.authUSerMiddleware, foodController.getFoodItems);

router.post(
  "/like",
  authMiddleware.authUSerMiddleware,
  foodController.likeFoodItem
);

router.post(
  "/save",
  authMiddleware.authUSerMiddleware,
  foodController.saveFood
);

router.get('/save', authMiddleware.authUSerMiddleware, foodController.getSavedFoodItems)

module.exports = router;
