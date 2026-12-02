const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Lista de tareas en memoria
let tareas = [
  { id: 1, titulo: 'Estudiar Node.js', completada: false },
  { id: 2, titulo: 'Practicar Express', completada: true },
  { id: 3, titulo: 'Subir tarea a GitHub', completada: false }
];

// Contador para generar IDs sin que se repitan aunque se eliminen tareas
let siguienteId = 4;

function generarId() {
  const nuevoId = siguienteId;
  siguienteId++;
  return nuevoId;
}

// 1. Consultar todas las tareas
app.get('/tareas', (req, res) => {
  res.json(tareas);
});

// 2. Consultar una tarea por ID
app.get('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id) || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID debe ser un número entero positivo' });
  }

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  res.json(tarea);
});

// 3. Registrar una nueva tarea (solo recibe titulo, completada inicia en false)
app.post('/tareas', (req, res) => {
  const { titulo } = req.body || {};

  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ error: 'El título es obligatorio y debe ser un texto válido' });
  }

  const nuevaTarea = {
    id: generarId(),
    titulo: titulo.trim(),
    completada: false
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

// 4. Actualizar una tarea
app.put('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id) || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID debe ser un número entero positivo' });
  }

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  const { titulo, completada } = req.body || {};

  if (titulo === undefined && completada === undefined) {
    return res.status(400).json({ error: 'Debes enviar al menos titulo o completada para actualizar' });
  }

  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ error: 'El título debe ser un texto no vacío' });
    }
    tarea.titulo = titulo.trim();
  }

  if (completada !== undefined) {
    if (typeof completada !== 'boolean') {
      return res.status(400).json({ error: 'El campo completada debe ser true o false' });
    }
    tarea.completada = completada;
  }

  res.json(tarea);
});

// 5. Eliminar una tarea
app.delete('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id) || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID debe ser un número entero positivo' });
  }

  const index = tareas.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  const tareaEliminada = tareas.splice(index, 1)[0];
  res.json({ mensaje: 'Tarea eliminada correctamente', tarea: tareaEliminada });
});

// Manejo básico de JSON mal escrito
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'El formato JSON enviado no es válido' });
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
