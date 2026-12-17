//this is the file that will create our connection pool
import pg from "pg";
import dotenv from "dotenv";
import chalk from "chalk";
dotenv.config();

//declare and initializa our connection pool
const { Pool } = pg
//console.log(`db password ${process.env.DB_PASSWORD}`)
//console.log(typeof(process.env.DB_PASSWORD))
const pool =  new Pool({
    host:process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

//sucessfull connection
pool.on("connect", () => {
    console.log(chalk.green("Connection Successful!"))
})

//if we get an error

pool.on("error", () => {
    console.log(chalk.red("Connection failed Error!!"))
})

export default pool