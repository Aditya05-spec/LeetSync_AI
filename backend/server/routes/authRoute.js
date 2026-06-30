const express = require('express')
const router = express.Router()

const authController = require("../controller/authController");
const { auth } = require("../middlewares/auth");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/profile", auth, authController.getProfile);

module.exports = router;


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNDBlNGY5YmFhM2Y1YTljOTFjNDJiYiIsImVtYWlsIjoic215bGVAZ21haWwuY29tIiwiYWNjb3VudFR5cGUiOiJTdHVkZW50IiwiaWF0IjoxNzgyNjM3ODMxLCJleHAiOjE3ODMyNDI2MzF9.akKrDpqHGbsxd97d7l8BBEYe7jUoPu7SNUz1xaFkN7c