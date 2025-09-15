import { validationResult } from "express-validator";

const resultadoValidacion = (req, res, next) => {
  const errores = validationResult(req);
    //error.isEmpty() = true todo salio bien, no hay errores en la validacion
    // error.isEmpty() = false hay errores en la validacion
    if (!errores.isEmpty()) {
        return res.status(400).json(errores.array());
}
next();
}

export default resultadoValidacion;