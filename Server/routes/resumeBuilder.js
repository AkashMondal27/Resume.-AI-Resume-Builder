import express from "express";
import isAuth from "../middlewares/authMiddleware.js";
import { createResume, deleteResume, getPublicResumeById, getResumeById, updateResume } from "../controllers/resumeController.js";
import { upload } from "../middlewares/multerMiddleware.js";

const resumeRouter=express.Router();

resumeRouter.post('/create',isAuth ,createResume);
resumeRouter.put('/update',upload.single("image"), isAuth ,updateResume);
resumeRouter.delete('/delete/:resumeId', isAuth ,deleteResume);
resumeRouter.get('/get/:resumeId', isAuth ,getResumeById);
resumeRouter.get('/public/resumeId', getPublicResumeById);

export default resumeRouter;