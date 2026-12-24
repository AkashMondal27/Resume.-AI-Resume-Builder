import express from "express";
import isAuth from "../middlewares/authMiddleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary } from "../controllers/aiController.js";
import { updateResume } from "../controllers/resumeController.js";


const aiRouter=express.Router();

aiRouter.post("/enhance-pro-sum", isAuth, enhanceProfessionalSummary)
aiRouter.post("/enhance-job-desc", isAuth, enhanceJobDescription)
aiRouter.post("/upload-resume", isAuth, updateResume)

export default aiRouter;