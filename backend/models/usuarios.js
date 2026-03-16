const mongoose = require("mongoose");

const usuariochema= new mongoose.Schema({
    nombre:String,
    comentario:String,
    creado:{
        type:Date,
        default:Date.now
    },
    img:String
})

module.exports = mongoose.model("Usuario",usuariochema)