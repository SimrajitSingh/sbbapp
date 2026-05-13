import db from '../db.js';

const Station = {

  getStationByUser: (userId) => {
    return new Promise((resolve, reject) => {
      db.query(
        `SELECT s.id, s.station, s.descStation
         FROM stationselection ss
         JOIN station s ON s.id = ss.stationId
         WHERE ss.userId = ?`,
        [userId],
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
    });
  },

  // NEW: Get all stations
  getAllStations: () => {
    return new Promise((resolve, reject) => {
      db.query(
        `SELECT id, station, descStation FROM station ORDER BY id ASC`,
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
    });
  },

  // NEW: Get product progress across all stations
  getProductProgress: (productId) => {
    return new Promise((resolve, reject) => {
      db.query(
        `SELECT stationId, station_status FROM product_process WHERE productId = ?`,
        [productId],
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
    });
  }

};

export default Station;