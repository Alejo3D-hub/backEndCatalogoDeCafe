import { Router } from "express";
import { borrarProductoPorId, crearProducto, editarProductoPorId, leerProductos, leerProductosPorId, test } from "../controllers/productos.controllers.js";

const router = Router();
// get, post, put, delete solicitud, request
router.route('/test').get(test);
router.route('/').get(leerProductos).post(crearProducto)
router.route('/:id').get(leerProductosPorId).delete(borrarProductoPorId).put(editarProductoPorId);

export default router;
// clase 69 modulo 3 28min revisar quizas mas adelante