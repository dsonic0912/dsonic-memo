import express from 'express';
import { errorHandler } from '#middlewares/errorHandler.js';
import memoRouter from '#routes/memo.js';
import { verifyConnection } from '#db/db.js';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/memos", memoRouter);

// Error Handler
app.use(errorHandler);

// Verify database connection at startup
verifyConnection();

export default app;
