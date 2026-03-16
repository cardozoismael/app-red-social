const express = require("express");
const app = express();
const cors= require("cors")

const PORT = 1234 ;

const mongoose = require("mongoose");
const MONGO_URL = "mongodb://localhost:27017/db_posts_usuarios"

mongoose.connect(MONGO_URL).then(()=>console.log("conectado a mongoDB"))
    .catch(err=>console.error("error al conectar",err))

app.use(cors())
app.use(express.json());
const Usuario = require("./models/usuarios")

app.get("/obtener",async(req,res)=>{
    try{
        const usuarios = await Usuario.find();
        res.json(usuarios)
    }catch(err){res.status(500).json({error:"error al obtener los datos"})}
})

app.post("/agregar",async(req,res)=>{
    try{
        const nuevoUsuario = new Usuario(req.body);
        await nuevoUsuario.save();
        res.status(201).json(nuevoUsuario)
    }catch(err){
        res.status(500).json({error:"error al guardar el usuario"})
    }
})

app.delete("/eliminar/:id",async(req,res)=>{
    try{
        const {id} = req.params;
        const eliminado =await Usuario.findByIdAndDelete(id)
        if(!eliminado){
            return res.status(404).json({error:"comentario no encontrado"})
        }res.json({mesage:"comentario eliminado",eliminado})
    }catch(err){res.status(500).json({error:"error al eliminar el comentario"})}
})

app.put("/actualizar/:id", async (req,res)=>{
    try{
        const {id} = req.params
        const actualizado = await Usuario.findByIdAndUpdate(id,req.body,{new:true})
            if(!actualizado){
                return res.status(404).json({error:"comentario no encontrado"})
            }res.json({mensaje:"comentario actualizado",actualizado})
    }catch(err){
        res.status(500).json({error:"error al actualizar comentario"})
    }
})




app.listen(PORT,()=>{
    console.log(`servidor corriendo en el puerto : ${PORT}`)
})