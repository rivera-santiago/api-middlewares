const express = require('express');
const app = express();

const logger = require("./middlewares/logger");
const estudiantes = require("./routes/estudiantes");

app.use(express.json());

// Middleware global
app.use(logger);

// Rutas
app.use("/estudiantes", estudiantes);

app.listen(3000, () => {
    console.log("Servidor ejecutándose en puerto 3000");
});

module.exports = app;