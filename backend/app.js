import express from "express";
import cors from "cors";
import { technoRouteur } from "./routes/technology.routes.js";

const app = express();

app.use(express.json());
app.use(cors());

//Routes
app.use("/api/technologies", technoRouteur);

export { app };
