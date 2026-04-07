import express from 'express'
import dotenv from "dotenv";
dotenv.config();
import cors from 'cors'
import dbconnect from './Database/dbconnect.js';
import Route from './Routes/expense.route.js';

const app = express();

dbconnect();
console.log("env port:", process.env.PORT);
app.use(cors());

app.use(express.json());          // parse JSON
app.use(express.urlencoded({ extended: true })); // parse form data

app.use("/api", Route);
const PORT = process.env.PORT || 3004;



// It start the server an then show messagle on terminal
app.listen(PORT, () => {
  console.log(`Server is running on PORT:${PORT}`);
});
