import mongoose from 'mongoose';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors'
import { test } from './Backend/Controller/Practica2.controllers.js';

dotenv.config();
mongoose.connect(process.env.url_db)
.then(()=>console.log("Funciona la conexion a la base de datos"))
.catch((error)=>console.log("No funciona la conexion a la base"))
const app = express();
app.use(cors());
app.listen(4000, ()=>console.log("Se escucha el puerto/servidor"))
test();

