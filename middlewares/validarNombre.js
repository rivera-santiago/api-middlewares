function validarNombre(req, res, next) {

    const { nombre } = req.body;

    if (!nombre) {
        return res.status(400).json({
            mensaje: "Nombre requerido"
        });
    }

    next();
}

module.exports = validarNombre;
