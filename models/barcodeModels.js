import db from '../db.js';

const Barcode = {

  checkBarcode: (barcode) => {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM product WHERE barcode = ?",
        [barcode],
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
    });
  },

  insertBarcode: (barcode, categoryId) => {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO product (barcode, categoryID, datetime) VALUES (?, ?, NOW())",
        [barcode, categoryId],
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
    });
  },

  // renamed barcode → productId
  checkSameStationProcessed: (productId, stationId) => {
    return new Promise((resolve, reject) => {
      db.query(
        `SELECT * FROM product_process 
         WHERE productId = ? 
         AND stationId = ? 
         AND station_status = 1`,
        [productId, stationId],
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
    });
  },

  // renamed barcode → productId
  checkPreviousStationProcessed: (productId, stationId) => {
    return new Promise((resolve, reject) => {
      const prevStation = stationId - 1;

      if (prevStation <= 0) {
        resolve(true);
        return;
      }

      db.query(
        `SELECT * FROM product_process 
         WHERE productId = ? 
         AND stationId = ? 
         AND station_status = 1`,
        [productId, prevStation],
        (err, result) => {
          if (err) reject(err);
          else {
            if (result.length > 0) resolve(true);
            else resolve(false);
          }
        }
      );
    });
  }

};

export default Barcode;