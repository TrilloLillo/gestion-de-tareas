# 🛠️ E1- M8 Ejercicio
## API de Gestión de Tareas ✅

### Instrucciones:

En tu archivo principal (app.js), implementarás cinco rutas que corresponden a las operaciones CRUD estándar. Asegúrate de usar el middleware express.json() para que tu servidor pueda parsear los cuerpos de las solicitudes en formato JSON

// Añade este middleware al inicio de tu configuración de Express
app.use(express.json());

## 1. Obtener Todas las Tareas

 

    Endpoint: GET /tareas

    Descripción: Debe devolver un array con todas las tareas existentes en la base de datos.

    Lógica:

        Usa el método Tarea.findAll() de Sequelize.

        Envía el resultado como una respuesta JSON usando res.json(tareas).

        El código de estado por defecto es 200 (OK), lo cual es correcto para esta operación.

## 2. Obtener una Tarea por su ID

    Endpoint: GET /tareas/:id

    Descripción: Debe devolver una única tarea, identificada por el id proporcionado en la URL.

    Lógica:

        Accede al id desde los parámetros de la ruta con req.params.id.

        Usa el método Tarea.findByPk(id).

        Manejo de Errores: Si la tarea no se encuentra (tarea es null), devuelve un código de estado 404 (Not Found) con un mensaje de error.

        Si se encuentra, devuelve la tarea con res.json(tarea).

## 3. Crear una Nueva Tarea

    Endpoint: POST /tareas

    Descripción: Debe crear una nueva tarea con los datos enviados en el cuerpo de la solicitud.

    Lógica:

        Accede a los datos (titulo, descripcion) desde el cuerpo de la solicitud con req.body.

        Usa el método Tarea.create(req.body) para crear el nuevo registro.

        Devuelve la tarea recién creada como confirmación, pero con el código de estado 201 (Created), que es el estándar para una creación exitosa. Usa res.status(201).json(nuevaTarea).

## 4. Actualizar una Tarea Existente

    Endpoint: PUT /tareas/:id

    Descripción: Debe actualizar los datos de una tarea existente.

    Lógica:

        Obtén el id de req.params y los nuevos datos de req.body.

        Usa el método Tarea.update(req.body, { where: { id: id } }).

        Este método devuelve un array con el número de filas afectadas. Si es 0, significa que la tarea no existió, por lo que debes devolver un 404.

        Si la actualización es exitosa, puedes devolver un mensaje de confirmación o la tarea actualizada (haciendo una consulta adicional). Un código 200 (OK) es apropiado.

## 5. Eliminar una Tarea

    Endpoint: DELETE /tareas/:id

    Descripción: Debe eliminar una tarea de la base de datos.

    Lógica:

        Obtén el id de req.params.

        Usa Tarea.destroy({ where: { id: id } }).

        Al igual que con update, verifica el número de filas afectadas. Si es 0, devuelve un 404.

        Si la eliminación es exitosa, devuelve un código de estado 204 (No Content), que indica que la operación se completó pero no hay nada que devolver. Usa res.status(204).send().

