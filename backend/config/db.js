import {neon} from "@neondatabase/serverless"
import dotenv from "dotenv"

dotenv.config();

const { PGHOST, PGDATABASE , PGUSER, PGPASSWORD } = process.env;

// ============================================================
// THIS CREATE A SQL CONNECTION USING env VARIABLE
// ============================================================
export const sql = neon(
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require&channel_binding=require`
)
// ============================================================
// THIS SQL FUNCTION IS USED AS A TAGGED TEMPLATE LITERAL,WHICH
// ALLOWS US TO WRITE SQL QUERIES SAFELY
// ============================================================