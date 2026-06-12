function validarCorreo(req, res, next) {

    const { correo } = req.body;

    if (!correo) {
        return res.status(400).json({
            mensaje: "Correo requerido"
        });
    }

    next();
}

module.exports = validarCorreo;
