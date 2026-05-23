// ============================================================
// IMPORTS
// ============================================================
import express  from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js"
import { sql } from "./config/db.js";
import nodeFetch from "node-fetch";
import path from "path"

// ============================================================
// DOTENV CONGIG
// ============================================================
dotenv.config()

// ============================================================
// NODE-FETCH
// ============================================================
if(!global.fetch){
    global.fetch = nodeFetch;
}

// ============================================================
//  EXPRESS AND PORT SETUP
// ============================================================
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.resolve()

// ============================================================
//  MIDDLEWARE TO RUN BETWEEN REQUEST AND RESPONSE.
//  HELMET IS A SECURITY MIDDLEWARE THAT HELPS YOU TO PROTECT
//  YOUR APP
// ============================================================
app.use(express.json())
app.use(helmet({
    contentSecurityPolicy: false,
}))
app.use(cors())
app.use(morgan("dev"))

// ============================================================
// GET REQUEST FROM PRODUCTROUTES
// ============================================================
app.use("/api/products", productRoutes)

if(process.env.NODE_ENV === "production") {
    // SERVE REACT APP
    app.use(express.static(path.join(__dirname,"/frontend/dist")))

    app.get("*", (req,res) => {
        res.sendFile(path.resolve(__dirname,"frontend","dist", "index.html"))
    })
}

async function initDB() {
    try {
        await sql`
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            image VARCHAR(255) NOT NULL,
            price DECIMAL(10,2) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    console.log("DATABASE INITIALIZE SUCCESSFULLY")
    } catch (error) {
        console.log("error initDB", error)
    }
}

// ============================================================
// initializes a web server to accept incoming HTTP requests 
// on a specified port and host
// ============================================================
initDB().then(() => {
    app.listen(PORT,() =>{
        console.log("Server is running on port" + PORT)
    })
})