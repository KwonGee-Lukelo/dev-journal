import dotenv from "dotenv";
import { app } from "./app.js";

const Port = process.env.PORT || 3000;

app.listen(Port, () => {
  console.log(`Votre serveur tourne sur le port ${Port}`);
});
