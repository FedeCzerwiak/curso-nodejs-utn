const productsModel = require("../models/productsModel");

getAll = async function (req, res, next){
    try{
        const documents = await productsModel.find();
        res.status(200).json(documents);
    }catch (e){
        console.log(e);
        next(e);
    }
};

module.exports = {
    getAll
};