const express = require("express");
const router = express.Router();

const controller = require("../controllers/user.controller");

console.log("DEBUG controller:", controller);
console.log("DEBUG signupUser type:", typeof controller.signupUser);

router.post("/signup", controller.signupUser);

module.exports = router;
