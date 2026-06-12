const express = require("express");

const router = express.Router();

const validarNombre = require("../middlewares/validarNombre");
const validarCorreo = require("../middlewares/validarCorreo");
const validarEdad = require("../middlewares/validarEdad");

let estudiantes = [];

router.get("/", (req, res) => {
  res.json(estudiantes);
});

router.post(
  "/",
  validarNombre,
  validarCorreo,
  validarEdad,
  (req, res) => {

    estudiantes.push(req.body);

    res.json({
      mensaje: "Estudiante creado"
    });
  }
);

router.put("/:id", (req, res) => {

  res.json({
    mensaje: "Estudiante actualizado"
  });

});

router.delete("/:id", (req, res) => {

  res.json({
    mensaje: "Estudiante eliminado"
  });

});

module.exports = router;
