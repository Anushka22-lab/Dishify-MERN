const foodModel = require('../models/food.model');
const { v4: uuid } = require("uuid")
const storageService = require('../services/storage.service')

/* Single video upload */
async function createfood(req, res) {
    try {
        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid())

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner._id
        })

        res.status(201).json({
            message: "Food created successfully",
            food: foodItem
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Error creating food" })
    }
}

/* Multiple videos upload */
async function createMultipleFoods(req, res) {
    try {
        const uploadedVideos = [];

        for (const file of req.files) {
            const fileUploadResult = await storageService.uploadFile(file.buffer, uuid());

            const foodItem = await foodModel.create({
                name: req.body.name,
                description: req.body.description,
                video: fileUploadResult.url,
                foodPartner: req.foodPartner._id
            })

            uploadedVideos.push(foodItem);
        }

        res.status(201).json({
            message: "Multiple foods created successfully",
            foods: uploadedVideos
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Error uploading multiple foods" })
    }
}

/* Get all food items */
async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({})
        res.status(200).json({
            message: "Food items fetched successfully",
            foodItems
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Error fetching food items" })
    }
}

module.exports = {
    createfood,
    createMultipleFoods,
    getFoodItems
}
