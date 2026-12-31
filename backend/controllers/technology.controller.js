import {
  createTechnoService,
  deleteTechnoService,
  getAllTechnoService,
  getTechnoByIdService,
  updateTechnoService,
} from "../services/technology.service.js";

export const createTechnoController = async (req, res) => {
  try {
    const { nomTechno, typeTechno } = req.body;
    let newTechnologie = await createTechnoService(nomTechno, typeTechno);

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
    const data = await getAllTechnoService();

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

export const getTechnoByIdController = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);

    const resultRequest = await getTechnoByIdService(id);

    return res.status(200).json({
      success: true,
      data: resultRequest,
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

export const updateTechnoController = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { nom, type } = req.body;

    const resultRequest = await updateTechnoService(id, nom, type);

    return res.status(200).json({
      success: true,
      message: "Technologie modifiée",
      data: resultRequest,
    });
  } catch (error) {
    console.log("Erreur de modification d'une Technologie", error);
    return res.status(500).json({
      success: false,
      error: {
        code: 500,
        message: "Erreur serveur",
      },
    });
  }
};

export const deleteTechnoController = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);

    const resultRequest = await deleteTechnoService(id);

    return res.status(200).json({
      success: true,
      message: "Technologie supprimée",
      data: resultRequest,
    });
  } catch (error) {
    console.log("Erreur de suppression d'une Technologie", error);

    return res.status(500).json({
      success: false,
      error: {
        code: 500,
        message: "Erreur serveur",
      },
    });
  }
};
