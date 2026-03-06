const express = require("express");
const cors = require("cors");
const empleadosAIRoutes = require("./routes/empleadoAIRoutes");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(cors());
app.use(express.json());
// Rutas
app.use("/api/empleados", empleadosAIRoutes);
// Ruta de inicio
app.get("/", (req, res) => {
  res.send("API de Empleados funcionando correctamente con PostgreSQL");
});
// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
