const express = require('express');
const router = express.Router();

const {
    getAllLibros,
    createLibro,
    deleteLibro,
    updateLibro,
    getLibroById
} = require('../controllers/libroController');

const validarLibro = require('../filters/libros/validarLibro');

// rutas para la gestion de libros
router.get('/', getAllLibros);
router.get('/:id', getLibroById);
router.post('/', validarLibro, createLibro);
router.delete('/:id', deleteLibro);
router.put('/:id', validarLibro, updateLibro);

module.exports = router;