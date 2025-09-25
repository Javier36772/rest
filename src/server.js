const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(cors());
app.use(morgan('dev'));

app.use('/api', routes);

// 404 para rutas no encontradas
app.use((req, res) => {
	res.status(404).json({ error: 'Not Found' });
});

app.listen(PORT, () => {
	console.log(`API escuchando en http://localhost:${PORT}`);
}); 