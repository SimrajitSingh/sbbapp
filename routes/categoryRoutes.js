// routes/categoryRoutes.js
import express from 'express';
import { getCategoriesController } from '../controllers/categoryController.js';

const router = express.Router();

// Define the route for getting categories
router.get('/categories', getCategoriesController);  // Map this route to the controller

export default router;