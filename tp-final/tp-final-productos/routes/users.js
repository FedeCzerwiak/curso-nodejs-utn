var express = require('express');
var router = express.Router();

const usersController = require("../controllers/usersController");

router.get("/", usersController.getAll);
router.post("/signup", usersController.createUser);
router.post("/auth", usersController.loginUser);

module.exports = router;
