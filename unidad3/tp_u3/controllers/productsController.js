const ProductsModel = require("../models/productsModel");

const getAll = async function(req, res, next){
    try{
        const documents = await ProductsModel.find();
        res.status(200).json(documents);
    }catch(e){
        console.log(e);
        res.json(e.message);
        next(e);
    }
};

const getById = async function(req, res, next){
    try{
        const documents = await ProductsModel.findById(req.params.id);
        res.status(200).json(documents);
    }catch(e){
        console.log(e);
        res.json(e.message);
        next(e);
    }
};

const createProduct = async function(req, res, next){
    try{
        const product = new ProductsModel({
            name: req.body.name,
            price: req.body.price,
            description: req.body.description,
            quantity: req.body.quantity,
        });
        const document = await product.save();
        res.status(201).json(document);
    }catch(e){
        console.log(e);
        res.status(400).json(e.message);
    }
};

const deleteProduct = async function(req, res, next){
  try {
    await ProductsModel.deleteOne({ _id: req.params.id });
    res.status(204).json();
  } catch (e) {
    console.log(e);
  }
};


const updateProduct = async function(req, res, next){
    try {
      await ProductsModel.updateOne({ _id: req.params.id }, req.body);
      res.status(204).json();
    } catch (e) {
      console.log(e);
    }
};

module.exports = {
    getAll,
    getById,
    createProduct,
    deleteProduct,
    updateProduct,
};