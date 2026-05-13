import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

import { saveNGProduct, scanNGProduct, updateNGProduct } from '../controllers/ngproductController.js';

const router = express.Router();


// Ensure upload folder exists
const uploadDir = 'uploads/ngproduct';

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


// Multer storage config
const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }

});


const upload = multer({ storage: storage });


// Routes
router.post('/save', saveNGProduct);

router.post('/scan', scanNGProduct);

router.post('/update', upload.array('images', 3), updateNGProduct);


export default router;