const foodModel=require('../models/food.model');
const storageService=require('../services/storage.service')
const likeModel=require('../models/likes.model')
const saveModel=require('../models/save.model')
const {v4:uuid}=require('uuid')

async function createFood(req,res) {

    const fileUploadResult=await storageService.uploadFile(req.file.buffer, uuid())
    const foodItem=await foodModel.create({
        name: req.body.name,
        description:req.body.description,
        video:fileUploadResult.url,
        foodpartner:req.foodPartner._id
    })
    res.status(201).json({
        message: "Food item created successfully",
        food: foodItem
    })
}
async function getFoodItems(req,res) {
    const foodItems = await foodModel
  .find({})
  .populate("foodpartner", "restaurantName fullName restaurantAddress");

        res.status(200).json({
            message:"Food items fetched successfully",
            foodItems
        })
    
}

async function likeFoodItem(req, res) {
    const { foodId } = req.body;
    const user=req.user;
    const isAlreadyLiked=await likeModel.findOne({
        food:foodId,
        user:user._id

    })
    if(isAlreadyLiked) {
      await likeModel.deleteOne({
        user:user._id,
        food:foodId
      })
    await foodModel.findByIdAndUpdate(
        foodId,
        {$inc:{likesCount:-1}
    })

    return res.status(200).json({
        message:"Food item unliked successfully"
       })
    }
    const like=await likeModel.create({
        food:foodId,
        user:user._id
    })

    await foodModel.findByIdAndUpdate(
        foodId,
        {$inc:{likesCount:1}
    })
    res.status(201).json({
        message:"Food item liked successfully",
        like
    })
}

async function saveFoodItem(req, res){
    const { foodId } = req.body;
    const user=req.user;        
    const isAlreadySaved=await saveModel.findOne({
        food:foodId,
        user:user._id
    })
    if(isAlreadySaved) {
        await saveModel.deleteOne({
            food:foodId,
            user:user._id
        })
        return res.status(200).json({
            message:"Food item unsaved successfully"
        })
    }
    const savedItem=await saveModel.create({
        food:foodId,
        user:user._id
    })
    res.status(201).json({
        message:"Food item saved successfully",
        savedItem
    })
}

async function getSavedFood(req, res) {
  const user = req.user;

  const saved = await saveModel
    .find({ user: user._id })
    .populate({
      path: "food",
      select: "video description foodpartner likesCount",
    })
    .sort({ createdAt: -1 });

  // remove nulls if food was deleted
  const savedFoods = saved
    .map(s => s.food)
    .filter(Boolean);

  res.status(200).json({
    savedFoods,
  });
}

async function getLikedFoods(req, res) {
  try {
    const user = req.user;

    const likes = await likeModel
      .find({ user: user._id })
      .select("food -_id");

    const likedFoods = likes.map(like => like.food.toString());

    res.status(200).json({
      likedFoods
    });
  } catch (err) {
    console.error("Get liked foods error:", err);
    res.status(500).json({
      message: "Failed to fetch liked foods"
    });
  }
}


module.exports={
    createFood,
    getFoodItems,
    likeFoodItem,
    saveFoodItem,
    getSavedFood,
    getLikedFoods
}