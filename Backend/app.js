import express from 'express';
import connectDB from './db/config.js';
import authRouter from './router/auth.js';  
import dotenv from 'dotenv';

dotenv.config();

connectDB(); // MongoDB
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies


// Routes
app.use('/api/auth', authRouter); // Use the auth router for authentication routes


export default app;