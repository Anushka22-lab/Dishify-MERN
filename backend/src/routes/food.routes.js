const express = require('express')
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware')
const foodController = require('../controllers/food.controller')
const multer = require('multer');
const upload = multer({
    storage: multer.memoryStorage(),
})

/* Single video upload (old route) */
router.post('/',
    authMiddleware.authFoodPartnerMiddleware,
    upload.single("video"),
    foodController.createfood
)

/* Multiple video upload (new route) */
router.post('/multiple',
    authMiddleware.authFoodPartnerMiddleware,
    upload.array("videos", 10),   // 👈 max 10 videos ek saath
    foodController.createMultipleFoods
)

/* GET method /api/food/ [protected] */
router.get('/',
    authMiddleware.authUserMiddleware,
    foodController.getFoodItems
)

module.exports = router;
