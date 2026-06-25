const express = require('express');
const app = express();
app.use(express.json());

const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.json({ mensaje: 'TaskFlow API funcionando correctamente' });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});