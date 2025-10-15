const foodPartnerModel = require('../models/foodpartner.model');
const foodModel = require('../models/food.model')

async function getFoodPartnerById(req, res) {
    const { id } = req.params;

    const foodPartner = await foodPartnerModel.findById(id).select('-password')  // exlcude password field
    const foodItemsByFoodPartner = await foodModel.find({foodPartner: id})

    if(!foodPartner){
        return res.status(404).json({ message: 'Food Partner not found' });
    }

    res.status(200).json(
   {
        message: 'Food Partner fetched successfully',
        foodPartner: {
           ...foodPartner.toObject(),
           foodItems: foodItemsByFoodPartner
        },
        
   }
    );
}

module.exports= { getFoodPartnerById };