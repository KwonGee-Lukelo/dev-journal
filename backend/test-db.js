import pool from "./config/db.js";

try {
  const result = await pool.query("SELECT NOW()");
  console.log("CONNEXION REUSSIE", result.rows[0]);
} catch (error) {
  console.log("ERREUR DE CONNEXION", error.message);
} finally {
  pool.end();
}
