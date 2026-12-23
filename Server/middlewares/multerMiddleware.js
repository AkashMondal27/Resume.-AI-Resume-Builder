// Multer is used to handle file uploads in Express.
import multer from "multer";


// Configure where and how uploaded files will be stored
const storage = multer.diskStorage({})

export const upload = multer({ storage: storage })

/*  file.originalname)  ==> Save the file using its original name 
// const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9) :-If you want unique filenames .*/
