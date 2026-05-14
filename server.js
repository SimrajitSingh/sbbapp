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
app.use('/api2/users', userRoutes);
app.use('/api2', categoryRoutes);
app.use('/api2', stationRoutes);
app.use('/api2/barcode', barcodeRoutes);
app.use('/api2/checklist', checklistRoutes);
app.use('/api2/productProcess', productProcessRoutes);
app.use('/api2/ngproduct', ngproductRoutes);



// TEST ROUTE
app.get('/test', (req, res) => {
  res.send("Server working");
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});