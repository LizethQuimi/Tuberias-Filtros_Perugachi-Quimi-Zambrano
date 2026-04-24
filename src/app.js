const express = require('express');
const cors = require('cors');
require('dotenv').config();

const autorRoutes = require('./routes/autorRoutes');
const libroRoutes = require('./routes/libroRoutes');
const prestamoRoutes = require('./routes/prestamoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');



const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('src/public')); // abre el index
app.use('/comp', express.static('src/comp')); // aqui cargamos los componentes 

//asignamos las rutas
app.use('/api/autores', autorRoutes);
app.use('/api/libros', libroRoutes);
app.use('/api/prestamos', prestamoRoutes);
app.use('/api/usuarios', usuarioRoutes);


app.get('/heath', (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a mi API' });
}   );

// 404 rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        ok: false,
        error: 'Ruta no encontrada'
    });
});

// Middleware global de errores
app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        ok: false,
        error: err.message || 'Error interno del servidor'
    });
});
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});

//localhost:3000/api/autores


