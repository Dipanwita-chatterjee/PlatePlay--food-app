const foodPartnerModel=require('../models/foodPartner.model')
const foodModel=require('../models/food.model');
async function getFoodPartnerById(req,res){
    const foodPartnerId=req.params.id;

    const foodPartner=await foodPartnerModel.findById(foodPartnerId)
    const foodItemsByFoodPartner=await foodModel.find({foodpartner: foodPartnerId});
    if(!foodPartner){
        return res.status(404).json({
            message:"Food Partner not found"
        })
    }
    
    return res.status(200).json({
        message:"Food Partner retrieved successfully",
        foodPartner:{
            ...foodPartner.toObject(),
            foodItems: foodItemsByFoodPartner
        },

    });
    
}
module.exports={
    getFoodPartnerById,
}