import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

const validacionProducto = [
    body('nombreProducto').notEmpty().withMessage('El nombre del producto es obligatorio'),
    body('precio').notEmpty().withMessage('El precio es obligatorio'),
    (req, res, next) => resultadoValidacion(req, res, next)
    
]

export default validacionProducto;