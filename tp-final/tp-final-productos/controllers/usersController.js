const usersModel = require('../models/usersModel');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

getAll = async function(req,res,next){
  try {
      const usuarios = await usersModel.find();
      res.status(200).json(usuarios);
  } catch (e) { 
      next(e);
  }
};

createUser = async function (req, res, next) {
    try {
      const document = new usersModel(req.body);
      const response = await document.save();
      res.status(201).json(response);
    } catch (e) {
      next(e);
    }
};

loginUser = async function (req, res, next) {
    try {
      const document = await usersModel.findOne({ email: req.body.email });
      if (!document) {
        return res.json({ message: "El email y/o contraseña son incorrectos" });
      }
      if (bcrypt.compareSync(req.body.password, document.password)) {
        const token = jwt.sign(
          { userId: document._id },
          req.app.get("secretKey"),
          {
            expiresIn: "4h",
          }
        );
        res.json({ message: "El usuario es valido" });
      } else {
        return res.json({ message: "El email y/o contraseña son incorrectos" });
      }
    } catch (e) {
      next(e);
    }
};

module.exports = {
    createUser,
    loginUser,
    getAll
};