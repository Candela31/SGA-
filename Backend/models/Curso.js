const mongoose = require("mongoose")

const cursoSchema = new mongoose.Schema({
     
codigo: {
        type: String,
        unique: true,
        trim: true, 
        maxlength: 4,
        minlength: 3,
        required: true,
        uppercase: true,
    },
 nombre: {
        type: String,
        trim: true,
        required: true,
        minlength: 4,
        maxlength: 50
    },
descripcion: {
        type: String,
        trim: true,
        maxlength: 200
    },
duracion: {
        type: Number,
        min:1, 
        max: 160,
        required: true 
    }
},
    {
        versionKey: false
}
)
const Curso = mongoose.model('curso', cursoSchema);


module.exports = Curso;