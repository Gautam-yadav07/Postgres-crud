import express from "express";

import cors from "cors"

import dotenv from 'dotenv'
import pool from "./config/db.js";
import errorHandling from "./middleware/errorHandler.js";
import userRoutes from './routes/userRoutes.js'
import createUserTable from "./data/createUserTable.js";

dotenv.config()

const app = express();


//middlewares
app.use(express.json())
app.use(cors())
const port = process.env.PORT ||3000

//routes


//error handling middlware
app.use(errorHandling)

createUserTable();

//Testing postgres connection
// app.get("/", async(req, res)=>{
//     const result = await pool.query("SELECT current_database()");
//     res.send(`The database name is :${result.rows[0].current_database}`)
// })


app.use("/api", userRoutes)
//server running
app.listen(port, ()=>{
    console.log(`Server is running on http:localhost:${port}`)
})