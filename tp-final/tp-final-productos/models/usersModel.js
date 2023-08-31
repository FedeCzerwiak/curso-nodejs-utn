const mongoose = require("../config/mongodb");

const usersSchema = mongoose.Schema ({
    name:String,
    lastname:String,
    email: String,
    password: String,
});

const usersModel = mongoose.model("users", usersSchema);

module.exports = usersModel;