import { PrismaClient } from './generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const pClient = new PrismaClient({
    adapter: new PrismaPg({connectionString: process.env.DATABASE_URL})
});

export default pClient;
