import pool from "../config/db.js";
import { createTechnologie, getAllTechnologies } from "../db/technology.db.js";

export async function createTechnoService(nom, type) {
  const nomClean = nom.trim();
  const typeClean = type.trim();

  const result = await createTechnologie(nomClean, typeClean);
  return result;
}

export async function getAllTechnoService() {
  const result = await getAllTechnologies();
  return result;
}
