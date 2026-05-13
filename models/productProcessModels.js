import db from '../db.js';

const ProductProcess = {
  saveProcess: (userId, productId, stationId, stationStatus) => {
    return new Promise((resolve, reject) => {
      // Check if the product process already exists in the table
      const checkQuery = `
        SELECT id FROM product_process
        WHERE productId = ? AND stationId = ?
      `;

      db.query(checkQuery, [productId, stationId], (err, result) => {
        if (err) {
          console.error("Database error while checking product process:", err);  // Log the error
          return reject(new Error("Error checking product process"));
        }

        // If the record exists, update it
        if (result.length > 0) {
          const updateQuery = `
            UPDATE product_process
            SET station_status = ?, updatedatetime = NOW()
            WHERE productId = ? AND stationId = ?
          `;

          db.query(updateQuery, [stationStatus, productId, stationId], (err2) => {
            if (err2) {
              console.error("Database error while updating product process:", err2);  // Log the error
              return reject(new Error("Error updating product process"));
            }

            resolve({
              success: true,
              message: "Process updated"
            });
          });
        } else {
          // If the record doesn't exist, insert a new one
          const insertQuery = `
            INSERT INTO product_process
            (userId, productId, stationId, station_status, datetime)
            VALUES (?, ?, ?, ?, NOW())
          `;

          db.query(insertQuery, [userId, productId, stationId, stationStatus], (err3) => {
            if (err3) {
              console.error("Database error while inserting product process:", err3);  // Log the error
              return reject(new Error("Error inserting product process"));
            }

            resolve({
              success: true,
              message: "Process inserted"
            });
          });
        }
      });
    });
  }
};

export default ProductProcess;