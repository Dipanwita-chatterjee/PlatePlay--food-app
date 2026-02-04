const userModel=require('../models/user.model');
const foodPartnerModel=require('../models/foodPartner.model');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

async function registerUser(req, res) {
    const { fullName, email, phone, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    });

    if (isUserAlreadyExists) {
        return res.status(400).json({
            messsage: "User already exists."
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        phone,
        password: hashedPassword
    });

    const token = jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET
    );

    res.cookie("token", token);

    res.status(201).json({
        message: "User registered succesfully.",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName,
            phone: user.phone
        }
    });
}

async function loginUser(req,res) {
    const {email,password}=req.body;

    const user= await userModel.findOne({
        email
    })
    if(!user){
        return res.status(400).json({
            messsage: "invalid email or Password."
        })
    } 
    const isPasswordvalid= await bcrypt.compare(password,user.password);
    if(!isPasswordvalid){
        return res.status(400).json({
            messsage: "invalid email or Password."
        })        
    }
    const token= jwt.sign({
        id:user._id,
    }, process.env.JWT_SECRET)  //jwt security key

    res.cookie("token",token)
    res.status(201).json({
        messagae: "User logged in succesfully.",
        user:{
            _id:user._id,
            email:user.email,
            fullName:user.fullName
        }
    })
}
function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"User logged out successfully"
    });
}

async function registerFoodPartner(req, res) {
    const {
        fullName,
        restaurantName,
        email,
        phone,
        restaurantAddress,
        password
    } = req.body;

    const isAccountAlreadyExists = await foodPartnerModel.findOne({
        email
    });

    if (isAccountAlreadyExists) {
        return res.status(400).json({
            messsage: "Food Partner Account already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
        fullName,
        restaurantName,
        email,
        phone,
        restaurantAddress,
        password: hashedPassword
    });

    const token = jwt.sign(
        {
            id: foodPartner._id,
        },
        process.env.JWT_SECRET
    );

    res.cookie("token", token);

    res.status(201).json({
        message: "Food partner registered succesfully.",
        foodPartner: {
            _id: foodPartner._id,
            email: foodPartner.email,
            fullName: foodPartner.fullName,
            restaurantName: foodPartner.restaurantName,
            phone: foodPartner.phone,
            restaurantAddress: foodPartner.restaurantAddress
        }
    });
}

async function loginFoodPartner(req,res) {
    const {email,password}=req.body;

    const foodPartner= await foodPartnerModel.findOne({
        email
    })
    if(!foodPartner){
        return res.status(400).json({
            messsage: "invalid email or Password."
        })
    } 
    const isPasswordvalid= await bcrypt.compare(password,foodPartner.password);
    if(!isPasswordvalid){
        return res.status(400).json({
            messsage: "invalid email or Password."
        })        
    }
    const token= jwt.sign({
        id:foodPartner._id,
    }, process.env.JWT_SECRET)  //jwt security key

    res.cookie("token",token)
    res.status(201).json({
        messagae: "Food partner logged in succesfully.",
        foodPartner:{
            _id:foodPartner._id,
            email:foodPartner.email,
            fullName:foodPartner.fullName
        }
    })
}

function logoutFoodPartner(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"Food Partner logged out successfully"
    });
}

module.exports={
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}
