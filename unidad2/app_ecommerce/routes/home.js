var express = require('express');
var router = express.Router();

// Middleware para parsear JSON en las solicitudes
router.use(express.json());

// Productos
const productos = [
  { id: 1, nombre: 'Producto 1', precio: 10.0 },
  { id: 2, nombre: 'Producto 2', precio: 20.0 },
  { id: 3, nombre: 'Producto 3', precio: 30.0 },
];

// Ruta para la Home (Obtener todos los productos)
router.get('/', function (req, res) {
  res.json(productos);
});

// Ruta para Registro (No hay lógica de registro real, solo una respuesta)
router.post('/registro', function (req, res) {
  const { nombre, correo } = req.body;
  res.json({ mensaje: `Usuario ${nombre} registrado con correo ${correo}` });
});

// Ruta para Login (No hay lógica de login real, solo una respuesta)
router.post('/login', function (req, res) {
  const { correo } = req.body;
  res.json({ mensaje: `Usuario con correo ${correo} ha iniciado sesión` });
});

// Manejo de rutas no encontradas
router.use(function (req, res) {
  res.status(404).json({ mensaje: 'Página no encontrada' });
});

module.exports = router;