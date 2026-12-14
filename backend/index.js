import 'dotenv/config';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    const baseUrl = `http://localhost:${PORT}`;
    console.log(`Garash Backend corriendo en ${baseUrl}`);
    console.log(`Health check disponible en ${baseUrl}/api/health`);
});
