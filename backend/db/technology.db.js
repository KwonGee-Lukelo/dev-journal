import pool from "../config/db.js";

//Récuperer toute les technologies
export async function getAllTechnologies() {
  const result = await pool.query("SELECT * FROM TECHNOLOGIE");
  return result.rows;
}

//Ajouter une nouvelle technologie
export async function createTechnologie(nom, type) {
  const result = await pool.query(
    "INSERT INTO TECHNOLOGIE(nom, type) VALUES($1, $2) RETURNING *",
    [nom, type],
  );
  //RETURNING * renvoie la technologie qui vient d'être créée avec son id

  return result.rows;
}

//Verifier l'unicité du nom de la technologie
export async function checkNameTechno(nom) {
  const result = await pool.query(
    "SELECT * FROM TECHNOLOGIE WHERE LOWER(nom) = LOWER($1)",
    [nom],
  );

  return result.rows;
}
