import express from 'express';
import { config } from 'dotenv';
import salesRoute from './routes/salesRoute.js';

config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/sales', salesRoute);

const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}/`);
});