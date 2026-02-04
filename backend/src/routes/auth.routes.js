const express=require('express');
const authController=require('../controllers/auth.controller')
const router=express.Router();

//creating api, (req,res)=>.. is call back or controller (call back in auth.controller.js) and api is '/register'
//user auth APIs
router.post('/user/register',authController.registerUser)
router.post('/user/login',authController.loginUser)
router.get('/user/logout',authController.logoutUser)
//foodpartner auth APIs
router.post('/foodpartner/register',authController.registerFoodPartner)
router.post('/foodpartner/login',authController.loginFoodPartner)
router.get('/foodpartner/logout',authController.logoutFoodPartner)

module.exports=router;