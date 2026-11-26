const Curso = require("../models/Curso") 

async function obtenerCurso(req, res) { 
    const curso = await Curso.find()
    res.json(curso) 
}

async function obtenerCursoPorCodigo(req, res) {
    const curso = await Curso.findOne({ 
        codigo: Number(req.params.id)
    }) 
    if (!curso) { 
        return res.status(404).json({
            mensaje: "Curso no encontrado"
        })
    }
    res.json(curso) 
}

async function crearCurso(req, res) {
    const { codigo, nombre, descripcion, duracion } = req.body 
    if (!codigo || !nombre || !duracion) {
        return res.status(400).json({
            mensaje: "Los campos 'codigo', 'nombre' y 'duracion' son obligatorios"
        })
    }
    if (typeof nombre !== "string") {
        return res.status(400).json({
            mensaje: "El nombre debe ser un texto"
        })
    }
    if (typeof codigo !== "number") {
        return res.status(400).json({
            mensaje: "El código debe ser un número"
        })
    }
    const existe = await Curso.findOne({ 
        codigo
    })
    if (existe) { 
        return res.status(400).json({
            mensaje: "El código ya existe"
        })
    }
    const nuevoCurso = await Curso.create({ 
        codigo,
        nombre,
        descripcion,
        duracion
    })
    res.status(201).json(nuevoCurso) 
}

async function actualizarCurso(req, res) {
    const { nombre, descripcion, duracion } = req.body
    const curso = await Curso.findOneAndUpdate( 
        { codigo: Number(req.params.id) }, 
        { nombre, descripcion, duracion }, 
        { returnDocument: "after" } 
    )
    if (!curso) {
        return res.status(404).json({
            mensaje: "Curso no encontrado"
        })
    }

    res.json(curso)
}

async function eliminarCurso(req, res) {
    const curso = await Curso.findOneAndDelete( 
        { codigo: Number(req.params.id) } 
    )
    if (!curso) {
        return res.status(404).json({
            mensaje: "Curso no encontrado"
        })
    }

    res.json({ mensaje: "Curso eliminado correctamente" })
}

module.exports = {
    obtenerCurso,
    obtenerCursoPorCodigo,
    crearCurso,
    actualizarCurso,
    eliminarCurso,
} 