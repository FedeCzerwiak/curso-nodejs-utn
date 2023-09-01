const mongoose = require("../config/mongodb");

const categorySchema = new mongoose.Schema({
    name:{
      type: String,
      required:[true, "El campo es obligatorio"],
      minLength:[3, "El campo debe tener mas de 3 caracteres"]
    },
});

module.exports = mongoose.model("categories", categorySchema);
