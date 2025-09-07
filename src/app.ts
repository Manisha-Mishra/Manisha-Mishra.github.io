import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import { environment } from './environments/environment';
import router from './routes';

dotenv.config();

const app = express();

// Middleware for JSON parsing
app.use(express.json());

// Basic health check route
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

// Main routes
app.use(router);

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// Use environment port, fallback to 3000
const PORT = process.env.PORT || environment.port || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;