// userController.js (Angular backend)
import db from '../db.js';

export const loginUser = (req, res) => {

  const { userId, password } = req.body;

  const query = `
    SELECT u.*, r.code as roleCode
    FROM user u
    JOIN roles r ON r.id = u.role
    WHERE u.userId = ?
    AND u.password = ?
  `;

  db.query(query, [userId, password], (err, results) => {

    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({
        success: false,
        message: 'Database error'
      });
    }

    if (results.length > 0) {

      const userData = results[0];
      console.log('userData:', userData);        // see what comes back
      console.log('roleCode:', userData.roleCode);
      // Convert role code to lowercase string Angular expects
      const roleLabelMap = {
        'SUPERADMIN': 'superadmin',
        'SUPERVISOR':  'supervisor',
        'USER':        'user',
        'NGUSER':      'nguser'
      };

      const user = {
        id:       userData.id,
        username: userData.username,
        userId:   userData.userId,
        plant:    userData.plant,
        role:     roleLabelMap[userData.roleCode] || 'user'  // ✅ 'user', 'superadmin' etc.
      };

      req.session.user = user;

      return res.status(200).json({
        success: true,
        message: 'Login successful',
        user
      });

    } else {

      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });

    }

  });

};