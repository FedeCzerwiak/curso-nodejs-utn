const express = require('express');
const app = express();

// Middleware para parsear JSON en las solicitudes
app.use(express.json());

// Productos
const productos = [
  { id: 1, nombre: 'Producto 1', precio: 10.0 },
  { id: 2, nombre: 'Producto 2', precio: 20.0 },
  { id: 3, nombre: 'Producto 3', precio: 30.0 },
];

// Ruta para la Home (Obtener todos los productos)
app.get('/home', function (req, res) {
  res.json(productos);
});

// Ruta para Registro (No hay lógica de registro real, solo una respuesta)
app.post('/registro', function (req, res) {
  const { nombre, correo } = req.body;
  res.json({ mensaje: `Usuario ${nombre} registrado con correo ${correo}` });
});

// Ruta para Login (No hay lógica de login real, solo una respuesta)
app.post('/login', function (req, res) {
  const { correo } = req.body;
  res.json({ mensaje: `Usuario con correo ${correo} ha iniciado sesión` });
});

// Manejo de rutas no encontradas
app.use(function (req, res) {
  res.status(404).json({ mensaje: 'Página no encontrada' });
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor Express escuchando en el puerto ${PORT}`);
});