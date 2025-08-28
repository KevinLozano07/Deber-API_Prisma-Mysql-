const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function obtenerTodos() {
  return await prisma.tarea.findMany();
}

async function obtenerPorId(id) {
  return await prisma.tarea.findUnique({
    where: { id: parseInt(id) }
  });
}

async function crearTarea(data) {
  return await prisma.tarea.create({
    data: {
      nombre: data.nombre,
      descripcion: data.descripcion,
      estacompleta: data.estacompleta,
      fechacreacion: new Date()
    }
  });
}

async function actualizarTarea(id, data) {
  return await prisma.tarea.update({
    where: { id: parseInt(id) },
    data
  });
}

async function eliminarTarea(id) {
  return await prisma.tarea.delete({
    where: { id: parseInt(id) }
  });
}

module.exports = { obtenerTodos, obtenerPorId, crearTarea, actualizarTarea, eliminarTarea };