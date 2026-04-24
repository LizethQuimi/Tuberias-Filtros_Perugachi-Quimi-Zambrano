const Usuario = require('../../models/Usuario');
const Libro = require('../../models/Libro');

async function verificarExistenciaRelacionados(req, res, next) {
    try {
        const { usuario_id, libro_id } = req.body;

        const usuario = await Usuario.findById(usuario_id);
        if (!usuario) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        const libro = await Libro.findById(libro_id);
        if (!libro) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }

        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = verificarExistenciaRelacionados;