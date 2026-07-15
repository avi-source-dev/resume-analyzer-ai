import express from "express";
import cors from "cors";
import { upload } from "./middlewares/upload.middleware.js";
import { uploadResume } from "./controllers/resume.controller.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/resume",upload.single("resume"), uploadResume);
export default app;