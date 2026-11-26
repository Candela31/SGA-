const mongoose = require('mongoose');
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI); //
            console.log('Conexión a la base de datos establecida');
    
    } catch (error) {
        console.error( error);
    }
}
module.exports = connectDB;                                                                                                                     
