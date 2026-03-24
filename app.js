const express = require("express");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
const Tarea = require("./models/tarea");

dotenv.config();

const app = express();
app.use(express.json());

// Sincronizar los modelos con la base de datos
sequelize
  .sync()
  .then(() => {
    console.log("Base de datos sincronizada.");
  })
  .catch((error) => {
    console.error("Error al sincronizar la base de datos:", error);
  });

//obtener todas las tareas
app.get("/tareas", async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    res.json(tareas);
  } catch (error) {
    console.error("Error al obtener las tareas:", error);
    res.status(500).json({ error: "Error al obtener las tareas." });
  }
});

// obtener una tarea por su ID
app.get("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const tarea = await Tarea.findByPk(id);

    if (!tarea) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la tarea" });
  }
});

// crear una nueva tarea
app.post("/tareas", async (req, res) => {
  try {
    const nuevaTarea = await Tarea.create(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ error: "Error al crear la tarea" });
  }
});

// actualizar una tarea existente
app.put("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Tarea.update(req.body, {
      where: { id: id },
    });
    if (filasAfectadas === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    const tareaActualizada = await Tarea.findByPk(id);
    res.status(200).json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar la tarea" });
  }
});

//eliminar una tarea
app.delete("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const filasEliminadas = await Tarea.destroy({
      where: { id: id },
    });
    if (filasEliminadas === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    res.status(200).json({ message: "Tarea eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la tarea" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});