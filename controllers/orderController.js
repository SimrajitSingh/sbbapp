const db = require('../db');

// Create a new order
exports.createOrder = (req, res) => {
  const { user_id, product_id, quantity } = req.body;

  const query = 'INSERT INTO orders (user_id, product_id, quantity) VALUES (?, ?, ?)';
  db.query(query, [user_id, product_id, quantity], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to create order' });
    }
    res.status(201).json({ message: 'Order created successfully', orderId: results.insertId });
  });
};

// Get all orders
exports.getAllOrders = (req, res) => {
  const query = 'SELECT * FROM orders';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database query error' });
    }
    res.status(200).json(results); // Send orders data as response
  });
};