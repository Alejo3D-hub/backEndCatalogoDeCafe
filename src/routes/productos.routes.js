import { Router } from "express";
import { crearProducto, leerProductos, test } from "../controllers/productos.controllers.js";

const router = Router();
// get, post, put, delete
router.route('/test').get(test);
router.route('/').get(leerProductos).post(crearProducto)

export default router;
// clase 5 modulo 3 31min