import express from 'express';
import { getChecklistByStation } from '../controllers/checklistController.js';

const router = express.Router();

router.get('/:stationId', getChecklistByStation);

export default router;