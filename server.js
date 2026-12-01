
const express = require('express');

const app = express();
const PORT = 3000;

// Built-in middleware
app.use(express.json());

// Custom middleware
app.use((req, res, next) => {
    console.log(
        new Date().toISOString(),
        req.method,
        req.url
    );

    next();
});

// Product data
let products = [
    { id: 1, name: 'Keyboard', price: 1200 },
    { id: 2, name: 'Mouse', price: 700 }
];

// GET - Display all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// GET - Display product by ID
app.get('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.json(product);
});

// POST - Add a new product
app.post('/api/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || price === undefined ||
        !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({
            message: 'Valid name and price are required'
        });
    }

    const product = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price
    };

    products.push(product);

    res.status(201).json(product);
});

// PUT - Update a product
app.put('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, price } = req.body;

    if (name !== undefined) {
        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Invalid product name'
            });
        }
        product.name = name.trim();
    }

    if (price !== undefined) {
        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                message: 'Invalid product price'
            });
        }
        product.price = price;
    }

    res.json(product);
});

// DELETE - Delete a product
app.delete('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const deleted = products.splice(index, 1)[0];

    res.json({
        message: 'Product deleted successfully',
        product: deleted
    });
});

// Error-handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: 'Internal Server Error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
