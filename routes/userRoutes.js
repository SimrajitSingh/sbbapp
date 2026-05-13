// userRoutes.js
import express from 'express';
import { loginUser } from '../controllers/userController.js';  // Import the controller for login

const router = express.Router();

// POST route for user login
router.post('/login', loginUser);  // This calls the loginUser function in userController.js

export default router;