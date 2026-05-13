import db from '../db.js';

const Checklist = {
  getChecklist: (categoryId, stationId) => {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM product WHERE barcode = ? AND categoryId = ?`;
      db.query(query, [categoryId, stationId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  },

  saveInspection: (data) => {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO inspection 
        (barcode, checkpointId, result, remarks, userId, stationId)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      db.query(
        query,
        [
          data.barcode,
          data.checkpointId,
          data.result,
          data.remarks,
          data.userId,
          data.stationId
        ],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });
  }
};

export default Checklist;