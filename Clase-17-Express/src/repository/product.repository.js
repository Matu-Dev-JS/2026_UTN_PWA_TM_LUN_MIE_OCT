

/* 
Para que sirve/Que responsabilidad tiene REPOSITORY?
interactuar con la base de datos

Desarrollar la funcion:
- crearProducto(title, price)
- obtenerProductos(filtros)
- obtenerProductoPorId(product_id)
- eliminarProductoPorId(product_id)
- actualizarProductoPorId(product_id, updated_product)
*/

import Producto from "../models/product.model.js";

export async function crearProducto(title, price){
    return await Producto.create({
        title: title,
        price: price
    })
}

export async function obtenerProductos({ search_term, min_price, max_price } = {}) {
    const filtro = {}

    if (min_price !== undefined && min_price !== null && min_price !== '') {
        filtro.price = { ...filtro.price, $gte: Number(min_price) }
    }

    if (max_price !== undefined && max_price !== null && max_price !== '') {
        filtro.price = { ...filtro.price, $lte: Number(max_price) }
    }

    if (search_term !== undefined && search_term !== null && String(search_term).trim() !== '') {
        //Escapamos caracteres especiales para que el termino se busque como texto literal
        const termino = String(search_term).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        filtro.title = { $regex: termino, $options: 'i' }
    }

    return await Producto.find(filtro)
}

export async function obtenerProductoPorId(product_id) {
    const producto = await Producto.findById(product_id);
    return producto;
}

export async function eliminarProductoPorId(product_id) {
    return await Producto.findByIdAndDelete(product_id)
}

export async function actualizarProductoPorId(product_id, updated_product) {
    const productoActualizado = await Producto.findByIdAndUpdate(
        product_id,
        updated_product,
        { returnDocument: 'after' }
    )
    return productoActualizado
}
