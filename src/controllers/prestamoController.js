const Prestamo = require('../models/Prestamo');

// obtener todos los prestamos
const getAllPrestamos = async (req, res, next) => {
    try {
        const prestamos = await Prestamo.findAll();
        res.json(prestamos);
    } catch (error) {
        next(error);
    }
};

// obtener prestamo por id
const getPrestamoById = async (req, res, next) => {
    try {
        const prestamo = await Prestamo.findById(req.params.id);

        if (!prestamo) {
            return res.status(404).json({ error: 'Prestamo no encontrado' });
        }

        res.json(prestamo);
    } catch (error) {
        next(error);
    }
};

// crear prestamo
const createPrestamo = async (req, res, next) => {
    try {
        const nuevoPrestamo = await Prestamo.createPrestamo(req.body);
        res.status(201).json(nuevoPrestamo);
    } catch (error) {
        next(error);
    }
};

// actualizar prestamo
const updatePrestamo = async (req, res, next) => {
    try {
        const result = await Prestamo.updatePrestamo(req.params.id, req.body);
        res.json(result);
    } catch (error) {
        next(error);
    }
};

// eliminar prestamo
const deletePrestamo = async (req, res, next) => {
    try {
        const result = await Prestamo.deletePrestamo(req.params.id);
        res.json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllPrestamos,
    getPrestamoById,
    createPrestamo,
    updatePrestamo,
    deletePrestamo
};