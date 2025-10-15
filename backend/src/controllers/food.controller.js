const foodModel = require("../models/food.model");
const likeModel = require("../models/like.model");
const saveModel = require("../models/save.model");
const storageService = require("../services/storage.service");
const logger = require("../utils/logger");
// version 4 ki uuid use kr rhe hain.
const { v4: uuid } = require("uuid");

async function createFoodItem(req, res) {
  try {
    const { name, description } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Video file is required.",
      });
    }

    const fileData = await storageService.uploadFile(req.file.buffer, uuid());

    const foodItem = await foodModel.create({
      name,
      description,
      video: fileData.url,
      foodPartner: req.foodPartner._id,
    });

    res.status(201).json({
      message: "Food Created Successfully",
      foodItem: foodItem,
    });
  } catch (err) {
    logger.error(err);
    res.status(500).json({
      message: "An error occurred while creating the food item.",
    });
  }
}

async function getFoodItems(req, res, next) {
  const foodItems = await foodModel.find();
  res.status(200).json({
    message: "Food Items fetched successfully",
    foodItems: foodItems,
  });
}

async function likeFoodItem(req, res) {
  const { foodId } = req.body;
  const user = req.user;

  const isAlreadyLiked = await likeModel.findOne({
    user: user._id,
    food: foodId,
  });

  if (isAlreadyLiked) {
    await likeModel.deleteOne({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { likeCount: -1 },
    });

    return res.status(200).json({
      message: "Food Item Unliked Successfully",
    });
  }

  const like = await likeModel.create({
    user: user._id,
    food: foodId,
  });

  await foodModel.findByIdAndUpdate(foodId, {
    $inc: { likeCount: 1 },
  });

  res.status(201).json({
    message: "Food Item Liked Successfully",
    like,
  });
}

async function saveFood(req, res) {
  const { foodId } = req.body;
  const user = req.user;

  const isAlreadySaved = await saveModel.findOne({
    user: user._id,
    food: foodId,
  });

  if (isAlreadySaved) {
    await saveModel.deleteOne({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { saveCount: -1 },
    });

    return res.status(200).json({
      message: "Food Item Unsaved Successfully",
    });
  }

  const save = await saveModel.create({
    user: user._id,
    food: foodId,
  });

  await foodModel.findByIdAndUpdate(foodId, {
    $inc: { saveCount: 1 },
  });

  res.status(201).json({
    message: "Food Item Saved Successfully",
    save,
  });
}

async function getSavedFoodItems(req, res) {
  const userId = req.user;
  const savedFoodItems = await saveModel.find({ user: userId._id }).populate('food');

  if (!savedFoodItems || savedFoodItems.length === 0) {
    return res.status(404).json({
      message: "Saved food items not found.",
    });
  }

  res.json({
    message: "Saved Food Items fetched successfully",
    savedFoodItems,
  });
}

module.exports = {
  createFoodItem,
  getFoodItems,
  likeFoodItem,
  saveFood,
  getSavedFoodItems,
};
