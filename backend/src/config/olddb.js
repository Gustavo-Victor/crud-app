import mysql2 from "mysql2/promise"; 
import dotenv from "dotenv"; 

dotenv.config(); 

export const db = mysql2.createPool({
    database: process.env.DATABASE,
    host: process.env.HOST, 
    user: process.env.USER, 
    password: process.env.PASSWORD, 
    port: process.env.DATABASE_PORT,
    timeout: 10000,
    connectionLimit: 20
}); 

async function initializeDatabase() {
    try {
        const connection = await db.getConnection(); 
        connection.release(); 
        console.log("Database connection established successfully.");
    } catch(error) {
        console.log("Error initializing database:", error);
    }
}

initializeDatabase(); 