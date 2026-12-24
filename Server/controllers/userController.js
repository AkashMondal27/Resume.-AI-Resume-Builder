import genToken from "../configs/token.js";
import Resume from "../models/Resume.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";

/*------------------------------------------------------
           user sign up / Registration 
           POST: /api/users/register
  -----------------------------------------------------*/

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //   check if users gives all details
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fileds" });
    }

    // Check if User already Exists
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    //  password lenght  should be min 6
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    //password hasing
    const hashedPassword = await bcrypt.hash(password, 10);

    //Creaute new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    //Generate a token for the user so that they can be authenticated in future requests

    const token = await genToken(newUser._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 10 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });

    // return res.status(201).json(user)

    // Return response
    return res.status(201).json({
      message: "Registration successful",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Error signing up (controller/useerController.js): ${error.message}`,
      });
  }
};

/*------------------------------------------------------
                 user Login   
            POST: /api/users/login
  -----------------------------------------------------*/

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    //   check if user already exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email does not exists" });
    }

    //check if password is correct
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    //Generate a token for the user so that they can be authenticated in future requests

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });

    // return res.status(200).json({message:"login succesfully ", user})
    const safeUser = await User.findById(user._id).select("-password");

    return res.status(200).json({
      message: "Login successful",
      user: safeUser,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Login Error (controller/userController.js): ${error.message}`,
      });
  }
};

/*------------------------------------------------------
                 Getting user details  
            GET: /api/users/data
  -----------------------------------------------------*/
export const getUserById = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "user not found" });
    } else {
      return res.status(200).json(user);
    }
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/*---------------------------------------------------------------------
        Controller for getting user resumes
        GET:/api/users/resumes
 --------------------------------------------------------------------*/
export const getUserResumes = async (req, res) => {
  try {
    const userId = req.userId;

    //return user resumes
    const resumes = await Resume.find({ userId });
    return res.status(200).json(resumes);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
