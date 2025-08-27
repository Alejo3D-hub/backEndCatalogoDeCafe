import { Router } from "express";
import { borrarProductoPorId, crearProducto, leerProductos, leerProductosPorId, test } from "../controllers/productos.controllers.js";

const router = Router();
// get, post, put, delete solicitud, request
router.route('/test').get(test);
router.route('/').get(leerProductos).post(crearProducto)
router.route('/:id').get(leerProductosPorId).delete(borrarProductoPorId);

export default router;
// clase 5 modulo 3 1h53min