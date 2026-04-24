const Libro = require('../models/Libro');

// obtener todos los libros
const getAllLibros = async (req, res, next) => {
    try {
        const libros = await Libro.findAll();
        res.json(libros);
    } catch (error) {
        next(error);
    }
}

// crear libro
const createLibro = async (req, res, next) => {
    try {
        const nuevoLibro = await Libro.createLibro(req.body);
        res.status(201).json(nuevoLibro);
    } catch (error) {
        next(error);
    }
}

// eliminar libro
const deleteLibro = async (req, res, next) => {
    try {
        const result = await Libro.deleteLibro(req.params.id);
        res.json(result);
    } catch (error) {
        next(error);
    }
}

// actualizar libro
const updateLibro = async (req, res, next) => {
    try {
        const result = await Libro.updateLibro(req.params.id, req.body);
        res.json(result);
    } catch (error) {
        next(error);
    }
}

// buscar libro por id
const getLibroById = async (req, res, next) => {
    try {
        const libro = await Libro.findById(req.params.id);
        res.json(libro);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllLibros,
    createLibro,
    deleteLibro,
    updateLibro,
    getLibroById
}