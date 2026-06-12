function validarEdad(req, res, next) {

    const { edad } = req.body;

    if (edad < 18) {
        return res.status(400).json({
            mensaje: "Debe ser mayor de edad"
        });
    }

    next();
}

module.exports = validarEdad;
