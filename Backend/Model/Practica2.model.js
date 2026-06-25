import {model, Schema} from 'mongoose';

const EsquemaUsuarios = new Schema ({
    Id_usuario:Number,
    nombreUsuario:String,
    Contraseña:String,
    correo:String,
    numero:String,
    direccion:String
})

const EsquemaProducto = new Schema({
    id_producto:Number,
    producto:String,
    descripcion:String,
    precio:Number,
    stock:Number
})

const EsquemaPedido = new Schema({
    Id_usuario:Number,
    id_pedido:Number,
    total:Number,
    metodoPago:String,
    estado:String
})

const EsquemaDetalles = new Schema({
    id_pedido:Number,
    id_producto:Number,
    id_detalles:Number,
    cantidad:Number,
    subtotal:Number
})

export const TablaUsuarios = new model ("Usuarios",EsquemaUsuarios);
export const TablaPedido = new model("Pedidos",EsquemaPedido);
export const TablaDetalles = new model("Detalles",EsquemaDetalles);
export const TablaProductos = new model("Productos",EsquemaProducto); 