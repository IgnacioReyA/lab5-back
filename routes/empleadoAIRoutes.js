const express = require('express');
const router = express.Router();
const empleadosController = require('../controllers/empleadoAIController');

// GET - Obtener todos los empleados
router.get('/', empleadosController.getAllEmpleados);

// GET - Obtener un empleado por ID
router.get('/:id', empleadosController.getEmpleadoById);

// POST - Crear un nuevo empleado
router.post('/', empleadosController.createEmpleado);

// PUT - Actualizar un empleado
router.put('/:id', empleadosController.updateEmpleado);

// DELETE - Eliminar un empleado
router.delete('/:id', empleadosController.deleteEmpleado);

module.exports = router;