import {
  checkIdTechnologie,
  checkNameTechnologie,
} from "../db/technology.db.js";

//Verifier si les champs (nom et type) sont vide
export function checkIfInputExist(req, res, next) {
  const { nomTechno, typeTechno } = req.body;

  if (!nomTechno?.trim() || !typeTechno?.trim()) {
    return res.status(400).json({
      success: false,
      error: {
        code: 400,
        message: "Le nom et le type sont obligatoires",
      },
    });
  }
  next();
}

//Verifier si le nom de la technologie existe déjà dans la bdd
export async function checkNameTechnoExist(req, res, next) {
  try {
    const { nomTechno } = req.body;
    const nomClean = nomTechno?.trim(); /* Le ? veut dire si nomTechno n'existe 
      pas ne plante pas met juste undefined dans nomClean */

    /*On verifie si nomTechno en parametre existe déjà dans la bdd en appelant 
    la fonction checkNameTechno */
    const resultRequest = await checkNameTechnologie(nomClean);

    /*On verifie la longueur du tableau resultRequest pour determiner s'il contient 
    une technologie et si c'est le cas on renvoie un message d'erreur. 
    Le code HTTP 409 ce pour dire qu'il y a conflit*/
    if (resultRequest.length > 0) {
      return res.status(409).json({
        success: false,
        error: {
          code: 409,
          message: "Le nom de cette technologie existe déjà",
        },
      });
    }

    next();
  } catch (error) {
    console.log("Erreur de verification du nom de la technologie", error);

    return res.status(500).json({
      success: false,
      error: {
        code: 500,
        message: "Erreur serveur",
      },
    });
  }
}

//Verifier si l'id recuperer sur l'url existe dans la base des données
export async function checkIdTechnoExist(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    const resultRequest = await checkIdTechnologie(id);

    if (!resultRequest) {
      return res.status(404).json({
        success: false,
        error: {
          code: 404,
          message: "Cette technologie n'existe pas",
        },
      });
    }

    next();
  } catch (error) {
    console.log("Erreur de verification de la technologie", error);

    return res.status(500).json({
      success: false,
      error: {
        code: 500,
        message: "Erreur serveur",
      },
    });
  }
}
