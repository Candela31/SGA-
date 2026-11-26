require("dotenv").config() 


const express = require("express") 
const cors = require("cors")

const conectarDB = require("./config/database")
const alumnosRoutes = require("./routes/alumnos.routes") 
const docentesRoutes = require("./routes/docentes.routes")
const materiasRoutes = require("./routes/materias.routes")
const authRoutes  = require("./routes/authRoutes")
const cursoRoutes = require("./routes/curso.routes")

const app = express() 

app.use(express.json()) 
app.use(cors()) // Permite solicitudes desde cualquier origen
app.use("/alumnos", alumnosRoutes) 
app.use("/docentes", docentesRoutes)
app.use("/materias", materiasRoutes)
app.use("/auth", authRoutes) // Agrega las rutas de autenticación
app.use("/curso", cursoRoutes)

const PORT = process.env.PORT || 3000

conectarDB() 

console.log("Ejecutado con nodemon")

app.listen(PORT, () => { 
    console.log(`Servidor funcionando en http://localhost:${PORT}`)
})



//const conectarDB = require("./config/database")
//require("dotenv").config()
//const PORT = process.env.PORT || 3000



//conectarDB()



// Creo un middleware
// app.use((req, res, next) => {
//     console.log(req.method)
//     console.log(req.url)
//     next()
// })