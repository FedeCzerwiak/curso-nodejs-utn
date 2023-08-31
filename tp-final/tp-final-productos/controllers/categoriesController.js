const categoriesModel = require('../models/categoriesModel');

getAll = async function (req, res, next){
    try{
        const documents = await categoriesModel.find();
        res.status(200).json(documents);
    }catch (e){
        console.log(e);
        next(e);
    }
};

module.exports = {
    getAll
};