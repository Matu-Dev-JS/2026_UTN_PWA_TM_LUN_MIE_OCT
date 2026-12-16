import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import productController from '../controllers/product.controller.js'

const productRouter = express.Router()

// GET /api/products?search_term=&min_price=&max_price=
productRouter.get(
    '/',
    productController.listarProductos
)

// POST /api/products
productRouter.post(
    '/',
    authMiddleware,
    productController.crearProducto
)

// GET /api/products/:product_id
productRouter.get(
    '/:product_id',
    productController.obtenerProducto
)

// DELETE /api/products/:product_id
productRouter.delete(
    '/:product_id',
    productController.eliminarProducto
)

// PUT /api/products/:product_id
productRouter.put(
    '/:product_id',
    productController.actualizarProducto
)

export default productRouter
