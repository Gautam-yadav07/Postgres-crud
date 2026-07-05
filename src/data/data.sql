CREATE TABLE IF NOT EXISTS users (
    id serial primary key,
    name VARCHAR(30) NOT NULL,
    email VARCHAR (40) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
)