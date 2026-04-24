const express = require('express');
const router = express.Router();

const {
    getAllUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    getPrestamosByUsuario
} = require('../controllers/usuarioController');

const validarUsuario = require('../filters/usuarios/validarUsuario');

router.get('/', getAllUsuarios);
router.get('/:id', getUsuarioById);
router.post('/', validarUsuario, createUsuario);
router.put('/:id', validarUsuario, updateUsuario);
router.delete('/:id', deleteUsuario);
router.get('/:id/prestamos', getPrestamosByUsuario);

module.exports = router;