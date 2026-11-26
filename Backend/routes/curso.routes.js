const express = require("express")
const { verificarToken } = require("../middlewares/auth.middlewares")
// const alumnosController = require("../controllers/alumnos.controller")
const { obtenerCurso, crearCurso, actualizarCurso, eliminarCurso, obtenerCursoPorCodigo } = require("../controllers/curso.controllers")
const router = express.Router()
//get, post, put, delete    
router.get("/", verificarToken, obtenerCurso)

router.get("/:id", verificarToken, obtenerCursoPorCodigo)

router.post("/", verificarToken, crearCurso) //router.post("/", alumnosController.crearAlumno)

router.put("/:id", verificarToken, actualizarCurso)

router.delete("/:id", verificarToken,   eliminarCurso)

module.exports = router