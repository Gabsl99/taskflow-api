let tareas = [];
let idCounter = 1;

// Crear tarea
exports.createTask = (req, res) => {
    const { titulo, descripcion, prioridad, estado, usuarioAsignado } = req.body;
    const tarea = { id: idCounter++, titulo, descripcion, prioridad, estado, usuarioAsignado };
    tareas.push(tarea);
    res.status(201).json(tarea);
};

// Leer tareas con filtros
exports.getTasks = (req, res) => {
    const { usuario, estado, prioridad } = req.query;
    let resultado = tareas;
    if (usuario)   resultado = resultado.filter(t => t.usuarioAsignado === usuario);
    if (estado)    resultado = resultado.filter(t => t.estado === estado);
    if (prioridad) resultado = resultado.filter(t => t.prioridad === prioridad);
    res.json(resultado);
};

// Actualizar tarea
exports.updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);
    if (index === -1) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    tareas[index] = { ...tareas[index], ...req.body };
    res.json(tareas[index]);
};

// Eliminar tarea
exports.deleteTask = (req, res) => {
    const id = parseInt(req.params.id);
    tareas = tareas.filter(t => t.id !== id);
    res.json({ mensaje: 'Tarea eliminada correctamente' });
};