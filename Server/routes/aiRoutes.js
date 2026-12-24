import express from "express";
import isAuth from "../middlewares/authMiddleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary, uploadResume } from "../controllers/aiController.js";


const aiRouter=express.Router();

aiRouter.post("/enhance-pro-sum", isAuth, enhanceProfessionalSummary)
aiRouter.post("/enhance-job-desc", isAuth, enhanceJobDescription)
aiRouter.post("/upload-resume", isAuth, uploadResume)

export default aiRouter;