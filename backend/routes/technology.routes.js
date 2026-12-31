import express from "express";
import {
  checkIdTechnoExist,
  checkIfInputExist,
  checkNameTechnoExist,
} from "../middlewares/validateTechnology.middleware.js";

import {
  createTechnoController,
  getAllTechnoController,
  getTechnoByIdController,
  updateTechnoController,
} from "../controllers/technology.controller.js";

const technoRouteur = express.Router();

//Lister les technologies
technoRouteur.get("/", getAllTechnoController);

//Créer une technologie
technoRouteur.post(
  "/",
  checkIfInputExist,
  checkNameTechnoExist,
  createTechnoController,
);

//Récuperer une technologie par son id
technoRouteur.get("/:id", checkIdTechnoExist, getTechnoByIdController);

//Modifier une technologie
technoRouteur.put("/:id", checkIdTechnoExist, updateTechnoController);

export { technoRouteur };
