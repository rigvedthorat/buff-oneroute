import { defineConfig } from '@prisma/config';
import * as dotenv from 'dotenv';

//load the variables from .env files
dotenv.config();
export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
