// src/seed.js
const mongoose = require('mongoose');
const User = require('./models/User'); 

const URI = 'mongodb://127.0.0.1:27017/mi_proyecto'; 

const seedDB = async () => {
    try {
        await mongoose.connect(URI);
        console.log("Conectado a la base de datos mi_proyecto");

        
        await User.deleteMany({});

      
        const users = [
            {
                email: "admin@demo.com",
                password: "123", 
                role: "admin"
            },
            {
                email: "user@demo.com",
                password: "123",
                role: "user"
            }
        ];

        // Insertar en la base de datos
        await User.insertMany(users);
        console.log("¡Usuarios creados con éxito en mi_proyecto!");

        
        mongoose.connection.close();
    } catch (error) {
        console.error("Error al crear datos:", error);
        process.exit(1);
    }
};

seedDB();