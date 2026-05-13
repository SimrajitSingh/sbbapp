import express from 'express';
import cors from 'cors';
import session from 'express-session';

import userRoutes from './routes/userRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import stationRoutes from './routes/stationRoutes.js';
import barcodeRoutes from './routes/barcodeRoutes.js';
import checklistRoutes from './routes/checklistRoutes.js';
import productProcessRoutes from './routes/productProcessRoutes.js';
import ngproductRoutes from './routes/ngproductRoutes.js';

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: 'user1',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
  })
);


// ROUTES
app.use('/api/users', userRoutes);
app.use('/api', categoryRoutes);
app.use('/api', stationRoutes);
app.use('/api/barcode', barcodeRoutes);
app.use('/api/checklist', checklistRoutes);
app.use('/api/productProcess', productProcessRoutes);
app.use('/api/ngproduct', ngproductRoutes);



// TEST ROUTE
app.get('/test', (req, res) => {
  res.send("Server working");
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});