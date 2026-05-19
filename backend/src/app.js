const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); 
const app = express();
const User = require('./models/User'); 

// conexion local
mongoose.connect('mongodb://127.0.0.1:27017/mi_proyecto')
  .then(() => console.log("onectado con exito a MongoDB"))
  .catch(err => console.error("Error al conectar a MongoDB:", err));

app.use(cors()); 
app.use(express.json()); 

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "El usuario no existe" });
        }

        if (user.password !== password) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        res.json({
            id: user._id,
            email: user.email,
            role: user.role, 
            name: user.name || "Usuario"
        });

    } catch (error) {
        
        console.error("Error real en el login:", error); 
        res.status(500).json({ message: "Error en el servidor" });
    }
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo con exito en http://localhost:${PORT}`);
});