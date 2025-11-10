// src/server.ts
import app from './app';
import prisma from './utils/prisma.client';

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, async () => {
    console.log(`Server listening on http://localhost:${PORT}`);
    try {
        // verify db connection at startup 
        await prisma.$connect();
        console.log('Connected to DB');
    } catch (err) {
        console.error('Failed to connect to DB', err);
        process.exit(1);
    }
});

process.on('SIGINT', async () => {
    console.log('SIGINT: closing');
    await prisma.$disconnect();
    server.close(() => process.exit(0));
});
