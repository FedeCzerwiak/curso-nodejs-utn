const productsModel = require("../models/productsModel");

const getAll = async function (req, res, next){
    try{
        const documents = await productsModel.find();
        res.status(200).json(documents);
    }catch (e){
        console.log(e);
        next(e);
    }
};

const getById = async function (req, res, next){
    try{
        const documents = await productsModel.findById(req.params.id);
        if (!documents) {
            return res.status(404).json({ message: 'No product found' });
        }
        res.status(200).json(documents);
    }catch (e){
        console.log(e);
        next(e);
    }
};

const addNew = async function (req, res){

    try {
        const product = new productsModel({
        name: req.body.name,
        price: req.body.price,
        code: req.body.code,
        description: req.body.description,
        category: req.body.category,
        });
        //Valido si ya tengo un codigo identificador repetido
        const existingData = await productsModel.findOne({ code: req.body.code });
        if (existingData) {
        return res.status(409).json({ message: 'Code already exists.' });
        }
        const document = await product.save();
        res.status(201).json(document);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getAll,
    addNew,
    getById
};