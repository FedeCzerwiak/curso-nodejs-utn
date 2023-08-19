const mongoose = require("mongoose");

mongoose.connect('mongodb://{host}:{port}/{database}')
.then(()=>(console.log("Conectado")))
.catch((error=>console.log(error)));

module.exports = mongoose;