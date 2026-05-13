import express from 'express';
import { getStationByUser, getAllStations, getProductProgress } from '../controllers/stationController.js';

const router = express.Router();

router.get('/station/user/:userId', getStationByUser);
router.get('/station/all', getAllStations);                         
router.get('/station/progress/:productId', getProductProgress);      

export default router;