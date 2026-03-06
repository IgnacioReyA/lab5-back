const pool = require("../db");
// Obtener todos los países
exports.getAllCountries = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM empleados ORDER BY nombre");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener los países:", error);
    res.status(500).json({ error: "Error al obtener los países" });
  }
};
// Obtener un país por ID
exports.getCountryById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM empleados WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "País no encontrado" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Error al obtener el país:", error);
    res.status(500).json({ error: "Error al obtener el país" });
  }
};
// Crear un nuevo país
exports.createCountry = async (req, res) => {
  const { nombre, empresa, edad, rol, correo } = req.body;
  // Validación básica
  if (!nombre) {
    return res.status(400).json({ error: "El nombre del país es obligatorio" });
  }
  try {
    const [result] = await pool.query(
      "INSERT INTO empleados (nombre, empresa, edad, rol, correo) VALUES (?, ?, ?, ?, ?)",
      [nombre, empresa, edad, rol, correo],
    );
    res.status(201).json({ id: result.insertId, nombre, empresa, edad, rol, correo });
  } catch (error) {
    console.error("Error al crear el país:", error);
    res.status(500).json({ error: "Error al crear el país" });
  }
};

// Actualizar un país existente
exports.updateCountry = async (req, res) => {
  const { nombre, empresa, edad, rol, correo } = req.body;
  const countryId = req.params.id;
  // Validación básica
  if (!nombre) {
    return res.status(400).json({ error: "El nombre del país es obligatorio" });
  }
  try {
    // Verificar si el país existe
    const [checkRows] = await pool.query(
      "SELECT * FROM empleados WHERE id = ?",
      [countryId],
    );
    if (checkRows.length === 0) {
      return res.status(404).json({ error: "País no encontrado" });
    }
    // Actualizar el país
    await pool.query(
      "UPDATE empleados SET nombre = ?, empresa = ?, edad = ?, rol = ?, correo = ? WHERE id = ?",
      [nombre, empresa, edad, rol, correo, countryId],
    );
    res.json({ id: countryId, nombre, empresa, edad, rol, correo });
  } catch (error) {
    console.error("Error al actualizar el país:", error);
    res.status(500).json({ error: "Error al actualizar el país" });
  }
};
// Eliminar un país
exports.deleteCountry = async (req, res) => {
  const countryId = req.params.id;
  try {
    // Verificar si el país existe
    const [checkRows] = await pool.query(
      "SELECT * FROM empleados WHERE id = ?",
      [countryId],
    );
    if (checkRows.length === 0) {
      return res.status(404).json({ error: "País no encontrado" });
    }
    // Eliminar el país
    await pool.query("DELETE FROM empleados WHERE id = ?", [countryId]);
    res.json({ message: "País eliminado con éxito" });
  } catch (error) {
    console.error("Error al eliminar el país:", error);
    res.status(500).json({ error: "Error al eliminar el país" });
  }
};
