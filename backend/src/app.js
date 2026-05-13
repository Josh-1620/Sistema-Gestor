const express = require('express');
const cors = require('cors');
const app = express();
// app.js (Backend)
const User = require('./models/User'); // modelo de mongose

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // buscar usuario
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "El usuario no existe" });
        }

        // validar contrasena
        if (user.password !== password) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        // AppRouter
        res.json({
            id: user._id,
            email: user.email,
            role: user.role, // "admin" o "user"
            name: user.name || "Usuario"
        });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor" });
    }
});