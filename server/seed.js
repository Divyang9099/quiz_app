import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/Question.js';

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const sample = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets","Cascading Style Sheets","Cascading Simple Sheets","Cars SUVs Sailboats"],
    answer: 1
  },
  {
    question: "What year was JavaScript launched?",
    options: ["1996","1995","1994","none of the above"],
    answer: 1
  }
];

await Question.insertMany(sample);
console.log('Inserted!');
mongoose.disconnect();