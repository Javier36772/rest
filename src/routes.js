const express = require('express');
const { users, products, findById } = require('./data');

const router = express.Router();

// Solo GET permitido
router.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

router.get('/users', (req, res) => {
	res.json(users);
});

router.get('/users/:id', (req, res) => {
	const user = findById(users, req.params.id);
	if (!user) return res.status(404).json({ error: 'User not found' });
	res.json(user);
});

router.get('/products', (req, res) => {
	res.json(products);
});

router.get('/products/:id', (req, res) => {
	const product = findById(products, req.params.id);
	if (!product) return res.status(404).json({ error: 'Product not found' });
	res.json(product);
});

// 405 para otros métodos en estas rutas base
const methodNotAllowed = (req, res) => res.status(405).json({ error: 'Method Not Allowed' });

router.all(['/users', '/users/:id', '/products', '/products/:id'], methodNotAllowed);

module.exports = router; 