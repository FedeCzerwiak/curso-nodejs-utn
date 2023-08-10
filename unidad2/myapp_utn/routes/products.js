var express = require('express');
var router = express.Router();

//Retornando los productos
router.get("/", function(req, res, next){
    console.log(req.query);
    //lectura de base de datos
    const productos = [
        {
            id: 1,
            name: "iphone 12",
            price: 1000,
        },
        {
            id: 2,
            name: "iphone 13",
            price: 1500
        },
    ];
    res.json(productos);
});
//Retornando un producto dado su id
router.get("/:id", function (req, res, next){
    console.log(req.params.id);
    //lectura de base de datos
    const producto = {
        id: 1,
        name: "iphone 12",
        price: 1000,
    };
    res.json(producto);
});

//Crear un producto
router.post("/", function (req, res, next){
    console.log(req.body);
    res.json(req.body);
});

//Actualizar un producto
router.put("/:id", function (req, res, next){
    console.log(req.params.id);
    console.log(req.body);
    res.json(req.body);
});

//Eliminar
router.delete("/:id", function (req, res, next){
    console.log(req.params.id);
    const producto = {
        id: 1,
        name: "iphone 12",
        price: 1000,
    };
    res.json(producto);
});

//Retornando todas las categorias de los productos
router.get("/categorias", function(req, res, next) {
    res.send("respond productos categorias");
});

module.exports = router;