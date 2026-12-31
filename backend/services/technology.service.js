import {
  createTechnologie,
  deleteTechnologie,
  getAllTechnologies,
  getTechnologieById,
  updateTechnologie,
} from "../db/technology.db.js";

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

export async function getTechnoByIdService(id) {
  const result = await getTechnologieById(id);
  return result;
}

export async function updateTechnoService(id, nom, type) {
  const nomClean = nom.trim();
  const typeClean = type.trim();

  const result = await updateTechnologie(id, nomClean, typeClean);
  return result;
}

export async function deleteTechnoService(id) {
  const dataId = id;

  const result = await deleteTechnologie(dataId);
  return result;
}
