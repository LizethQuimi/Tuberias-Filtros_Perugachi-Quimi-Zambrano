const express = require('express');
const router = express.Router();

 const{
    getAllAutores,
    createAutor,
    updateAutor,
    deleteAutor,
    searchAutores
} = require('../controllers/autorController');

const validarAutor = require('../filters/autores/validarAutor');

//rutas para la gestion de autores
router.get('/', getAllAutores);
router.get('/buscar', searchAutores);
router.post('/', validarAutor, createAutor);
router.put('/:id', validarAutor, updateAutor);
router.delete('/:id', deleteAutor);

module.exports = router;


