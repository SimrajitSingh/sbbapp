// models/productModels.js
import db from '../db.js';  // Database connection file (assuming you're using mysql2)

const Category = {
  getCategories: () => {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM categories';  // Your database query to get categories
      db.query(query, (err, results) => {
        if (err) {
          reject(err);  // Reject the promise in case of an error
        } else {
          resolve(results);  // Resolve with the results if no error occurs
        }
      });
    });
  }
};

export default Category;