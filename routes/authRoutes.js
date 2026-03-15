
const express = require("express");
const router = express.Router();

const {register,login,profile,logout} = require("../controllers/authController");

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.post("/register",register);
router.post("/login",login);

router.get("/profile",authMiddleware,profile);
router.put("/update", authMiddleware, authController.updateProfile);

router.post(
"/upload-avatar",
authMiddleware,
upload.single("avatar"),
authController.uploadProfileImage
);

router.get("/logout",logout);

module.exports= router;