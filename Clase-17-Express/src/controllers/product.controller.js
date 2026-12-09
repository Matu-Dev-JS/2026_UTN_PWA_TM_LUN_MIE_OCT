/* 
    Controller de productos.
    Cada metodo recibe (request, response) y lanza ServerError para los errores esperables.
    El error middleware declarado en main.js se encarga de responder.
*/

import {
    actualizarProductoPorId as actualizarProductoRepository,
    crearProducto as crearProductoRepository,
    eliminarProductoPorId as eliminarProductoRepository,
    obtenerProductoPorId as obtenerProductoRepository,
    obtenerProductos as obtenerProductosRepository
} from "../repository/product.repository.js"
import ServerError from "../utils/serverError.utils.js"
import { validarObjectId, validarStringRequerido } from "../utils/validation.utils.js"

class ProductController {
    async listarProductos(request, response) {
        /* 
        filtros: max_price, min_price, search_term
        */
        const { search_term, min_price, max_price } = request.query

        const hayMinPrice = min_price !== undefined && min_price !== ''
        const hayMaxPrice = max_price !== undefined && max_price !== ''

        /* Si hay precio minimo, debe ser un numero positivo */
        if (hayMinPrice && (isNaN(min_price) || Number(min_price) < 0)) {
            throw new ServerError('min_price debe ser un numero positivo', 400)
        }

        if (hayMaxPrice && (isNaN(max_price) || Number(max_price) < 0)) {
            throw new ServerError('max_price debe ser un numero positivo', 400)
        }

        if (hayMinPrice && hayMaxPrice && Number(min_price) >= Number(max_price)) {
            throw new ServerError('min_price debe ser un numero menor a max_price', 400)
        }

        const productos = await obtenerProductosRepository({
            search_term,
            min_price,
            max_price
        })

        return response.status(200).json({
            ok: true,
            message: "Lista de productos obtenida",
            data: {
                products: productos
            }
        })
    }

    async crearProducto(request, response) {
        console.log("EL CLIENTE QUE QUIERE CREAR PRODUCTO ES ", request.user.nombre)

        const { title, price } = request.body || {}

        if (!validarStringRequerido(title)) {
            throw new ServerError('title y price son valores requeridos', 400)
        }

        if (title.trim().length < 2) {
            throw new ServerError("title debe ser un string de mas de 2 caracteres", 400)
        }

        if (price === undefined || price === null || price === '' || isNaN(price) || Number(price) <= 0) {
            throw new ServerError("price debe ser un numero, positivo", 400)
        }

        const producto = await crearProductoRepository(title.trim(), Number(price))

        return response.status(201).json({
            ok: true,
            message: "producto creado exitosamente",
            data: {
                product: producto
            }
        })
    }

    async obtenerProducto(request, response) {
        const { product_id } = request.params

        if (!validarObjectId(product_id)) {
            throw new ServerError("product_id debe ser un ObjectId valido", 400)
        }

        const product_detail = await obtenerProductoRepository(product_id)
        if (!product_detail) {
            throw new ServerError("Producto por id no encontrado", 404)
        }

        return response.status(200).json({
            ok: true,
            message: 'Producto por id obtenido exitosamente',
            data: {
                product_detail: product_detail
            }
        })
    }

    async eliminarProducto(request, response) {
        const { product_id } = request.params

        if (!validarObjectId(product_id)) {
            throw new ServerError("product_id debe ser un ObjectId valido", 400)
        }

        const productoEliminado = await eliminarProductoRepository(product_id)
        if (!productoEliminado) {
            throw new ServerError('Producto no encontrado', 404)
        }

        return response.status(200).json({
            ok: true,
            message: "Producto eliminado exitosamente"
        })
    }

    async actualizarProducto(request, response) {
        const { product_id } = request.params
        const { price, title } = request.body || {}

        if (!validarObjectId(product_id)) {
            throw new ServerError("product_id debe ser un ObjectId valido", 400)
        }

        if (title !== undefined && (!validarStringRequerido(title) || title.trim().length < 2)) {
            throw new ServerError('El titulo debe ser un texto de mas de 2 caracteres', 400)
        }

        if (price !== undefined && (price === null || price === '' || isNaN(price) || Number(price) <= 0)) {
            throw new ServerError('El precio debe ser un numero positivo', 400)
        }

        if (title === undefined && price === undefined) {
            throw new ServerError('Debe enviar al menos un campo para actualizar (title o price)', 400)
        }

        const datos_actualizados = {}
        if (title !== undefined) {
            datos_actualizados.title = title.trim()
        }
        if (price !== undefined) {
            datos_actualizados.price = Number(price)
        }

        const productoActualizado = await actualizarProductoRepository(product_id, datos_actualizados)
        if (!productoActualizado) {
            throw new ServerError('Producto no encontrado', 404)
        }

        return response.status(200).json({
            ok: true,
            message: "Producto actualizado exitosamente",
            data: {
                product: productoActualizado
            }
        })
    }
}

const productController = new ProductController()
export default productController
