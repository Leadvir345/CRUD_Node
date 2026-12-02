# API de Tareas (Node.js y Express)

CRUD básico de tareas en memoria hecho con Node.js y Express.

## Cómo ejecutar

```bash
npm install
npm start
```

El servidor corre en `http://localhost:3000`.

## Endpoints

- `GET /tareas` - Consultar todas las tareas
- `GET /tareas/:id` - Consultar una tarea por ID
- `POST /tareas` - Registrar una tarea (`{ "titulo": "Mi tarea" }`, `completada` se asigna `false` por defecto)
- `PUT /tareas/:id` - Actualizar una tarea (`titulo` y/o `completada`)
- `DELETE /tareas/:id` - Eliminar una tarea
