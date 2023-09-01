const mongoose = require("../config/mongodb");

const productsSchema = mongoose.Schema ({
    name:{
        type: String,
        required:[true, "El campo es obligatorio"],
        minLength:[3, "El campo debe tener mas de 3 caracteres"]
    },
    price:{
        type: Number,
        required:[true, "El campo es obligatorio"],
        min:[0, "El campo debe ser mayor a cero"]
    },
    code:{ 
        type: String, 
        unique: true 
    },
    description:String,
    category: {
        type: mongoose.Schema.ObjectId,
        ref: "categories",
      },
});

module.exports = mongoose.model("products", productsSchema);