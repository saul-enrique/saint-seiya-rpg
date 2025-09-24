// 1. Requerimos la habilidad (la librería) Express
const express = require('express');

// 2. Creamos una instancia de nuestra aplicación de Express
const app = express();

// 3. Definimos el puerto en el que escuchará nuestro servidor
const PORT = 3000;

// 4. Servimos los archivos estáticos de la carpeta 'public'
app.use(express.static('public'));

// 5. Configuramos una ruta de prueba
app.get('/test', (req, res) => {
  res.send('¡El Cosmos del servidor está ardiendo!');
});

// 6. Ponemos el servidor a escuchar peticiones en el puerto definido
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});