import express from "express";
import {
  checkIdTechnoExist,
  checkIfInputExist,
  checkNameTechnoExist,
} from "../middlewares/validateTechnology.middleware.js";

import {
  createTechnoController,
  deleteTechnoController,
  getAllTechnoController,
  getTechnoByIdController,
  updateTechnoController,
} from "../controllers/technology.controller.js";

const technoRouteur = express.Router();

//Lister les technologies
technoRouteur.get("/", getAllTechnoController);

//Récuperer une technologie par son id
technoRouteur.get("/:id", checkIdTechnoExist, getTechnoByIdController);

//Créer une technologie
technoRouteur.post(
  "/",
  checkIfInputExist,
  checkNameTechnoExist,
  createTechnoController,
);

//Modifier une technologie
technoRouteur.put("/:id", checkIdTechnoExist, updateTechnoController);

//Supprimer une technologie
technoRouteur.delete("/:id", checkIdTechnoExist, deleteTechnoController);

export { technoRouteur };
