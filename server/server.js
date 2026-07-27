import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/users.js';
import apiRoutes from './routes/api.js';

// Load environment variables
dotenv.config();

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors({
    origin: '*', // Allow all client links for current local configuration
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api', userRoutes);
app.use('/api', apiRoutes);

// Root Hello route
app.get('/', (req, res) => {
    res.send('DigiGuide Kids Safety API is running...');
});

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});

export default app;

