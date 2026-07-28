const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: "Johanna Pérez",
    artista: "Matteo Bocelli",
    album: "Enamorarse"
  });
});

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));