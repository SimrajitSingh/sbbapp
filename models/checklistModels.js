import db from '../db.js';

const ChecklistModel = {

  getChecklistByStation: (stationId) => {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT id, checklistname, checklistdesc, priority
        FROM station_checklist
        WHERE stationid = ?
        AND status = 0
        ORDER BY priority ASC
      `;

      db.query(query, [stationId], (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  }

};

export default ChecklistModel;