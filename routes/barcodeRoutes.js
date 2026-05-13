import express from 'express';
import { saveBarcode } from '../controllers/barcodeController.js';

const router = express.Router();

router.post('/save-barcode', saveBarcode);
// Endpoint to get the progress of stations for a specific barcode

export default router;