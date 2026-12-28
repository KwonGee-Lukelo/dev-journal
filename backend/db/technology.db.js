import pool from "../config/db.js";

//Récuperer toute les technologies
export async function getAllTechnologies() {
  const result = await pool.query("SELECT * FROM TECHNOLOGIE");
  return result.rows;
}
