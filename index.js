const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const tareasRepo = require("./TareaRepo");

const app = express();
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Tareas con Prisma + MySQL",
      version: "1.0.0",
      description: "Documentación con Swagger para la API de tareas",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
  apis: ["./index.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @swagger
 * /posts:
 *   get:
 *     summary: Obtener todas las tareas
 *     responses:
 *       200:
 *         description: Lista de todas las tareas
 */
app.get("/posts", async (req, res) => {
  const posts = await tareasRepo.obtenerTodos();
  res.json(posts);
});

/**
 * @swagger
 * /posts/{id}:
 *   get:
 *     summary: Obtener tarea por id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la tarea
 *     responses:
 *       200:
 *         description: Tarea encontrada
 *       404:
 *         description: No encontrada
 */
app.get("/posts/:id", async (req, res) => {
  const post = await tareasRepo.obtenerPorId(req.params.id);
  post ? res.json(post) : res.status(404).json({ mensaje: "No encontrado" });
});

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Crear una nueva tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               estacompleta:
 *                 type: boolean
 *             example:
 *               nombre: "tarea"
 *               descripcion: "si"
 *               estacompleta: false
 *     responses:
 *       201:
 *         description: Tarea creada
 */
app.post("/posts", async (req, res) => {
  const nuevo = await tareasRepo.crearTarea(req.body);
  res.json(nuevo);
});

/**
 * @swagger
 * /posts/{id}:
 *   put:
 *     summary: Actualizar tarea existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               estacompleta:
 *                 type: boolean
 *             example:
 *               estacompleta: true
 *     responses:
 *       200:
 *         description: Tarea actualizada
 */
app.put("/posts/:id", async (req, res) => {
  const actualizado = await tareasRepo.actualizarTarea(req.params.id, req.body);
  res.json(actualizado);
});

/**
 * @swagger
 * /posts/{id}:
 *   delete:
 *     summary: Eliminar tarea por id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la tarea
 *     responses:
 *       200:
 *         description: Eliminado correctamente
 */
app.delete("/posts/:id", async (req, res) => {
  await tareasRepo.eliminarTarea(req.params.id);
  res.json({ mensaje: "Post eliminado" });
});

app.listen(3000, () => console.log("API corriendo en http://localhost:3000/api-docs/"));