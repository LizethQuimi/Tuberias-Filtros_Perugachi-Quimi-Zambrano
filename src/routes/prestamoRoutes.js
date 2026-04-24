const express = require('express');
const router = express.Router();

const {
    getAllPrestamos,
    getPrestamoById,
    createPrestamo,
    deletePrestamo,
    updatePrestamo,
} = require('../controllers/prestamoController');

const validarPrestamo = require('../filters/prestamos/validarPrestamo');
const verificarExistenciaRelacionados = require('../filters/prestamos/verificarExistenciaRelacionados');
const verificarDisponibilidadLibro = require('../filters/prestamos/verificarDisponibilidadLibro');
// rutas prestamos
router.get('/', getAllPrestamos);
router.get('/:id', getPrestamoById);
router.post('/', validarPrestamo, verificarExistenciaRelacionados, verificarDisponibilidadLibro, createPrestamo);
router.delete('/:id', deletePrestamo);
router.put('/:id', validarPrestamo, verificarExistenciaRelacionados, verificarDisponibilidadLibro, updatePrestamo);

module.exports = router;