var express = require("express");
var router = express.Router();

const productsController = require("../controllers/productsController");

router.get("/", productsController.getAll);

router.get("/:id", productsController.getById);

router.post("/add", 
    (req, res, next) => req.app.verifyToken(req, res, next),
    productsController.addNew
    );
  

module.exports = router;