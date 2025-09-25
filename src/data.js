// Datos en memoria (sin base de datos)
const users = [
	{ id: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
	{ id: 2, name: 'Alan Turing', email: 'alan@example.com' },
	{ id: 3, name: 'Grace Hopper', email: 'grace@example.com' }
];

const products = [
	{ id: 101, name: 'Keyboard', price: 49.99 },
	{ id: 102, name: 'Mouse', price: 29.99 },
	{ id: 103, name: 'Monitor', price: 199.99 }
];

function findById(list, id) {
	const numericId = Number(id);
	return list.find((item) => item.id === numericId) || null;
}

module.exports = { users, products, findById }; 