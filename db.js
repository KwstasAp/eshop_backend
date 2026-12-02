import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "eshop_backend",
    password: process.env.DB_PASSWORD,
    port: 5432
});

try{
   await db.connect();
} catch (error){
    console.log("There has been an error connecting to the database: ", error.message);
    process.exit(1);
}

export default db;