import express from 'express';
import cors from 'cors';
import { initDb } from './config/db.js';
import slotRoutes from './routes/slotRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', slotRoutes);

initDb().then(() => {
    console.log('Database initialized');
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error("Failed to initialize database", err);
});
