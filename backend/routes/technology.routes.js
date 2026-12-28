import express from "express";
import { getAllTechnologies } from "../db/technology.db.js";

const technoRouteur = express.Router();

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

export { technoRouteur };
