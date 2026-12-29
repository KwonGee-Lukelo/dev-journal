import { createTechnologie } from "../db/technology.db.js";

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
