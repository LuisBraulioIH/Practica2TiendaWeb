import { TablaDetalles } from "../Model/Practica2.model.js";
import { TablaPedido } from "../Model/Practica2.model.js";
import { TablaProductos } from "../Model/Practica2.model.js";
import { TablaUsuarios } from "../Model/Practica2.model.js";

TablaDetalles.create({
    Id_usuario:1,
    nombreUsuario:'pepe',
    Contraseña:'pepe123',
    correo:'pepe@gmail.com',
    numero:'4491118309',
    direccion:'fondo de bikini'
})

TablaProductos.create({
    id_producto:1,
    producto:'Espatula',
    descripcion:'Da vuelta a las carnes',
    precio:300,
    stock:30
})

TablaPedido.create({
    Id_usuario:1,
    id_pedido:1,
    total:300,
    metodoPago:'paypal',
    estado:'Bodega'
})

TablaDetalles.create({
    id_pedido:1,
    id_producto:1,
    id_detalles:1,
    cantidad:1,
    subtotal:300
})

export const test =(()=>console.log("Funciona toda la wea")); 