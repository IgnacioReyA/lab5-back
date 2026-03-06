const pool = require('../db');

// Obtener todos los empleados
exports.getAllEmpleados = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM empleados ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener empleados:', error);
    res.status(500).json({ error: 'Error al obtener los empleados' });
  }
};

// Obtener un empleado por ID
exports.getEmpleadoById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM empleados WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener empleado:', error);
    res.status(500).json({ error: 'Error al obtener el empleado' });
  }
};

// Crear un nuevo empleado
exports.createEmpleado = async (req, res) => {
  try {
    const { nombre, empresa, edad, rol, correo } = req.body;
    
    if (!nombre || !correo) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO empleados (nombre, empresa, edad, rol, correo) VALUES (?, ?, ?, ?, ?)',
      [nombre, empresa || null, edad || null, rol || null, correo]
    );
    
    res.status(201).json({ 
      id: result.insertId, 
      nombre, 
      empresa: empresa || null, 
      edad: edad || null, 
      rol: rol || null, 
      correo 
    });
  } catch (error) {
    console.error('Error al crear empleado:', error);
    res.status(500).json({ error: 'Error al crear el empleado' });
  }
};

// Actualizar un empleado
exports.updateEmpleado = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, empresa, edad, rol, correo } = req.body;
    
    if (!nombre || !correo) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }
    
    // Verificar si existe primero
    const [checkRows] = await pool.query('SELECT * FROM empleados WHERE id = ?', [id]);
    if (checkRows.length === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    
    await pool.query(
      'UPDATE empleados SET nombre = ?, empresa = ?, edad = ?, rol = ?, correo = ? WHERE id = ?',
      [nombre, empresa || null, edad || null, rol || null, correo, id]
    );
    
    res.json({ 
      id: parseInt(id), 
      nombre, 
      empresa: empresa || null, 
      edad: edad || null, 
      rol: rol || null, 
      correo 
    });
  } catch (error) {
    console.error('Error al actualizar empleado:', error);
    res.status(500).json({ error: 'Error al actualizar el empleado' });
  }
};

// Eliminar un empleado
exports.deleteEmpleado = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [checkRows] = await pool.query('SELECT * FROM empleados WHERE id = ?', [id]);
    if (checkRows.length === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    
    await pool.query('DELETE FROM empleados WHERE id = ?', [id]);
    
    res.json({ message: 'Empleado eliminado correctamente', id: parseInt(id) });
  } catch (error) {
    console.error('Error al eliminar empleado:', error);
    res.status(500).json({ error: 'Error al eliminar el empleado' });
  }
};