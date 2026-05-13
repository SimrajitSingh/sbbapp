const db = require('../db');

// Get all products
exports.getAllProducts = (req, res) => {
  const query = 'SELECT * FROM products';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database query error' });
    }
    res.status(200).json(results); // Send products data as response
  });
};

// Get a specific product by ID
exports.getProductById = (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM products WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database query error' });
    }
    res.status(200).json(results[0]); // Send product data as response
  });
};

