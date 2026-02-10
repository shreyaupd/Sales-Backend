import { prisma } from '../lib/prisma'
import dotenv from 'dotenv';

dotenv.config();
const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log('Database connected successfully using Prisma');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await prisma.$disconnect();
};

export { prisma, connectDB, disconnectDB };
