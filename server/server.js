import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import questionRouter from './routes/questions.js';

dotenv.config();
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use('/api/questions', questionRouter);

// mongo & server boot
mongoose.connect(process.env.MONGO_URI)
  .then(()=> console.log('Mongo connected'))
  .catch(err=> console.log(err));

app.listen(process.env.PORT, ()=>
   console.log(`Server running on port ${process.env.PORT}`)
);