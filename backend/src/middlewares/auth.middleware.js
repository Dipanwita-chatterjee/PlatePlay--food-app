console.log("AUTH MIDDLEWARE FILE LOADED");

const foodPartnerModel=require('../models/foodPartner.model');

const jwt=require('jsonwebtoken');
const userModel = require('../models/user.model');

async function authFoodPartnerMiddleware(req,res,next){
    console.log("cookies =", req.cookies);

    console.log("AUTH FOOD PARTNER MIDDLEWARE HIT");
    const token=req.cookies.token;
    if(!token){
       return res.status(401).json({
            message:"Please login first"
        })
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        console.log("decoded.id =", decoded.id);
        const foodPartner=await foodPartnerModel.findById(decoded.id);
        
        console.log("foodPartner =", foodPartner);
    
    if (!foodPartner) {
      return res.status(403).json({
        message: "Food partner access required"
      });
    }
    req.foodPartner=foodPartner;
    next();
    }
    catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })

    }
}

async function authUserMiddleware(req,res,next){
    const token=req.cookies.token;
    if(!token){
       return res.status(401).json({
            message:"Please login first"
        })
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        const user=await userModel.findById(decoded.id);

    req.user=user;
    next();
    }
    catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })

    }
}
module.exports={
    authFoodPartnerMiddleware,
    authUserMiddleware
}