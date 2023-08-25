const mongoose = require("mongoose");

mongoose.connect('mongodb://localhost:3000/dbtp3')
.then(()=>{
        console.log("Conectado");
})
.catch((error=>console.log(error)));

module.exports = mongoose;