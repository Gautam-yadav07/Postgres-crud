import pkg from 'pg'
import dotenv from 'dotenv'
dotenv.config()

const {Pool} = pkg;


const pool = new Pool({
    user:process.env.USER,
    host:process.env.HOST,
    database:process.env.DATABASE,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT
})


pool.on('connect',()=>{
    console.log("Connection pool established with database")
})


export default pool;