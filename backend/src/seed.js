// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User'); // ruta

const URI = process.env.MONGODB_URI;

const seedDB = async () => {
    try {
        await mongoose.connect(URI);
        console.log("Conectado");

       
        await User.deleteMany({});

        // 2. Definir usuarios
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

        // insertar en la DB
        await User.insertMany(users);
        console.log("Creados con éxito!");

        // Cerrar 
        mongoose.connection.close();
    } catch (error) {
        console.error("Error al crear datos:", error);
        process.exit(1);
    }
};

seedDB();