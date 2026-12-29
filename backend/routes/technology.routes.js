import express from "express";
import {
  checkIfInputExist,
  checkNameTechnoExist,
} from "../middlewares/validateTechnology.middleware.js";

import {
  createTechnoController,
  getAllTechnoController,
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

export { technoRouteur };
