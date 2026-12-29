import express from "express";
import { createTechnologie, getAllTechnologies } from "../db/technology.db.js";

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
technoRouteur.post("/", async (req, res) => {
  const { nomTechno, typeTechno } = req.body;

  try {
    if (!nomTechno || !typeTechno) {
      return res.status(400).json({
        success: false,
        error: {
          code: 400,
          message: "Nom et type sont obligatoire",
        },
      });
    }

    /*On fait appel a notre fonction createTechnologie pour inserer
    les data en lui passant pour paramètre nomTechno et typeTechno*/
    let newTechnologie = await createTechnologie(
      nomTechno.trim(),
      typeTechno.trim(),
    );

    return res.status(201).json({
      success: true,
      message: "Technologie créée",
      data: newTechnologie,
    });
  } catch (error) {
    console.log("Erreur de la création d'une Technologie", error);

    return res.status(500).json({
      success: false,
      error: {
        code: 500,
        message: "Erreur serveur",
      },
    });
  }
});

export { technoRouteur };
