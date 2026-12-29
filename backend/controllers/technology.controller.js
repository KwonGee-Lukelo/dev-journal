import { createTechnologie } from "../db/technology.db.js";
import { getAllTechnologies } from "../db/technology.db.js";

export const createTechnoController = async (req, res) => {
  try {
    const { nomTechno, typeTechno } = req.body;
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
};

export const getAllTechnoController = async (req, res) => {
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
};
