import Resume from "../models/Resume";

 
/*-------- ---------------------------
       Create new Resume 
       POST:/api/resumes/create
 -------------------------------------- */
 export const createResume=async(req,res)=>{
    try {
        const userId=req.userId;
        const{title}=req.body;

        //Creaate new resume
        const newResume= await Resume.create({userId,title})
        return res.status(201).json({
            message:"Resume created successfully",
            resume:newResume})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
 }


 /*-------- ---------------------------
       Delete Resume 
       POST:/api/resumes/delete
 -------------------------------------- */

 export const deleteResume=async(req,res)=>{
    try {
        const userId=req.userId;
        const{resumeId}=req.params;

        await Resume.findOneAndDelete({userId, _id:resumeId})

        return res.status(200).json({
            message:"Resume Deleted successfully",})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
 }
