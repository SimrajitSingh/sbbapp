import db from '../db.js';

const NGProduct = {

  // SAVE NG PRODUCT
  saveNGProduct: (userId, productId, stationId, defectDescription, remarks, suggestedAction) => {

    return new Promise((resolve, reject) => {

      const query = `
        INSERT INTO ngproduct
        (userID, productId, stationId, defectDescription, remarks, suggestedAction, datetime)
        VALUES (?, ?, ?, ?, ?, ?, NOW())
      `;

      db.query(
        query,
        [userId, productId, stationId, defectDescription, remarks, suggestedAction],
        (err, result) => {

          if (err) {
            console.error("DB insert error:", err);
            return reject(err);
          }

          resolve({
            success: true,
            id: result.insertId
          });

        }
      );

    });

  },


  // SCAN NG PRODUCT
  NGScan: (barcode) => {

    return new Promise((resolve, reject) => {

      const query = `
      SELECT 
          p.id AS productId,
          p.barcode,
          p.categoryID,
          pp.stationId,
          pp.station_status,
          s.station
      FROM product p
      LEFT JOIN product_process pp ON pp.productId = p.id
      LEFT JOIN station s ON s.id = pp.stationId
      WHERE p.barcode = ?
      ORDER BY pp.id DESC
      LIMIT 1
      `;

      db.query(query, [barcode], (err, result) => {

        if (err) {
          console.error("NG scan DB error:", err);
          return reject(err);
        }

        if (result.length === 0) {
          return resolve({
            success: false,
            message: "Product not found"
          });
        }

        const product = result[0];

        if (product.station_status !== 2) {
          return resolve({
            success: false,
            message: "This product is GOOD and cannot be scanned in NG page"
          });
        }

        resolve({
          success: true,
          product: product
        });

      });

    });

  },


 updateNGProduct: (productId, defectDescription, remarks, suggestedAction, image1, image2, image3) => {

  return new Promise((resolve, reject) => {

    const query = `
      UPDATE ngproduct
      SET defectDescription = ?, 
          remarks = ?, 
          suggestedAction = ?,
          image1 = ?,
          image2 = ?,
          image3 = ?,
          updatedStatus = 1,
          updatedDate = NOW()
      WHERE productId = ?
    `;

    db.query(
      query,
      [
        defectDescription,
        remarks,
        suggestedAction,
        image1,
        image2,
        image3,
        productId
      ],
      (err, result) => {

        if (err) {
          console.error("DB update error:", err);
          return reject(err);
        }

        resolve({
          success: true,
          message: "NG product updated successfully"
        });

      }
    );

  });

},

};

export default NGProduct;