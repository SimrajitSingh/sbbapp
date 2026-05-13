import express from 'express';
import { saveProductProcess } from '../controllers/productProcessController.js';

const router = express.Router();

router.post('/save', saveProductProcess);

export default router;