const mongoose = require("../config/mongodb");

const productsSchema = mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    quantity:Number,
});

module.exports = mongoose.model("productos",productsSchema);