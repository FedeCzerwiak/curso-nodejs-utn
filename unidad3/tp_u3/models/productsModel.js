const mongoose = require("../config/mongodb");

const productSchema = mongoose.Schema({
    name:{
        type: String,
        required: [true, "El campo nombre es obligatorio"],
    },
    price:{
        type: Number,
        min: [0, "Debe introducir un valor mayor a 0"],
    },
    description:String,
    quantity:Number,
});

const productsModel = mongoose.model("productos", productSchema);
module.exports = productsModel;