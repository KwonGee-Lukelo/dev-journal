import pool from "../config/db.js";

//Récuperer toute les technologies
export async function getAllTechnologies() {
  const result = await pool.query("SELECT * FROM TECHNOLOGIE");
  return result.rows;
}

//Récuperer une technologie par son id
export async function getTechnologieById(id) {
  const result = await pool.query(
    "SELECT * FROM TECHNOLOGIE WHERE id_techno = $1",
    [id],
  );
  return result.rows[0];
}

//Ajouter une nouvelle technologie
export async function createTechnologie(nom, type) {
  const result = await pool.query(
    "INSERT INTO TECHNOLOGIE(nom, type) VALUES($1, $2) RETURNING *",
    [nom, type],
  );
  //RETURNING * renvoie la technologie qui vient d'être créée avec son id

  return result.rows[0];
}

//Verifier l'unicité du nom de la technologie
export async function checkNameTechnologie(nom) {
  const result = await pool.query(
    "SELECT * FROM TECHNOLOGIE WHERE LOWER(nom) = LOWER($1)",
    [nom],
  );

  return result.rows;
}

//verifier que l'Id existe
export async function checkIdTechnologie(id) {
  const result = await pool.query(
    "SELECT id_techno FROM TECHNOLOGIE WHERE id_techno = $1",
    [id],
  );

  return result.rows[0];
}

//Modifier techno
export async function updateTechnologie(id, nom, type) {
  const result = await pool.query(
    "UPDATE TECHNOLOGIE SET nom = $1, type = $2 WHERE id_techno = $3 RETURNING *",
    [nom, type, id],
  );

  return result.rows[0];
}

//Supprimer techno
export async function deleteTechnologie(id) {
  const result = await pool.query(
    "DELETE FROM TECHNOLOGIE WHERE id_techno = $1",
    [id],
  );

  return result.rows[0];
}
