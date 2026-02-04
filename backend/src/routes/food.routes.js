const express=require('express');
const router=express.Router();
const foodController=require('../controllers/food.controller')
const authMiddleware=require('../middlewares/auth.middleware')
const multer=require('multer')

const upload= multer({
    storage:multer.memoryStorage(),
})
//POST /api/food/  [protected]        create middleware for protection 
router.post('/',authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodController.createFood);

//GET /api/food/   [protected]
router.get('/',authMiddleware.authUserMiddleware,foodController.getFoodItems)

router.post('/like',authMiddleware.authUserMiddleware,foodController.likeFoodItem)

router.post('/save',authMiddleware.authUserMiddleware,foodController.saveFoodItem)

router.get("/saved",authMiddleware.authUserMiddleware,foodController.getSavedFood);

router.get("/liked",authMiddleware.authUserMiddleware,foodController.getLikedFoods);



module.exports=router