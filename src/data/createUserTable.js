import pool from "../config/db.js";

const createUserTable = async()=>{
    const queryText = `
    CREATE TABLE IF NOT EXISTS users (
    id serial primary key,
    name VARCHAR(30) NOT NULL,
    email VARCHAR (40) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
)`;
    try {
        pool.query(queryText);
        console.log("user table created if not exits")
    } catch (error) {
        console.log("Error Creating users table",error)
    }

}

export default createUserTable;