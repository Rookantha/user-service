import express from 'express';
import userRoutes from './routes/user.routes';
import { errorHandler } from './middlewares/error.middleware';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173',  // frontend URL
    credentials: false,                // true if using cookies
}));

// Health check
app.get('/health', (_, res) => res.json({ status: 'ok' }));

// API versioning - keep it simple: v1
app.use('/api/v1/users', userRoutes);

// Error handler (last)
app.use(errorHandler);

export default app;
