import express from "express";
import { getAllTechnologies } from "../db/technology.db.js";
import {
  checkIfInputExist,
  checkNameTechnoExist,
} from "../middlewares/validateTechnology.middleware.js";

import { createTechnoController } from "../controllers/technology.controller.js";

const technoRouteur = express.Router();

//Lister les technologies
technoRouteur.get("/", async (req, res) => {
  try {
    const data = await getAllTechnologies();

    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        error: {
          code: 404,
          message: "Aucune technologie trouvée",
        },
      });
    }

    return res.status(200).json({
      success: true,
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: {
        code: 500,
        message: "Erreur serveur",
      },
    });
  }
});

//Créer une technologie
technoRouteur.post(
  "/",
  checkIfInputExist,
  checkNameTechnoExist,
  createTechnoController,
);

export { technoRouteur };
