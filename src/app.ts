import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import employeeRoutes from './routes/employeeRoutes';
import { setupSwagger } from './swagger';

dotenv.config();

export const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Employee CRUD API is running');
});

app.use('/api/employees', employeeRoutes);

setupSwagger(app);

