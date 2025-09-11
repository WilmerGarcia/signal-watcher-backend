import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import analizeRoutes from './routes/analize';
import eventRouter from './routes/events';
import swatchlistRoutes from './routes/watchlists';
import authRoutes from './auth/routes';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/analize', analizeRoutes);
app.use('/api/events', eventRouter);
app.use('/api/watchlists', swatchlistRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (_req, res) => res.send('OK'));

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on port ${port}`));
