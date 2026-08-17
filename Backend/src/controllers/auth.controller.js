import userModel from "../models/user.model.js"
import blacklistTokenModel from "../models/blacklist.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

const register = async (req,res) => {
    const {username,email,password} = req.body

    if(!username || !email || !password) {
       return res.status(400).json({
            message:"All fields are mandatory"
        })
    }

    const ifUserExists = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(ifUserExists) {
        return res.status(400).json({
            message:"User already exists"
        })
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password:hash
    })

    const token = jwt.sign({id:user._id,username:user.username},
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("token",token);

    res.status(201).json({
        message:"User registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

const login = async (req,res) => {
    const {email,password} = req.body

    const user = await userModel.findOne({
        email
    })

    if(!user) {
        return res.status(400).json({
            message:"User with this credentials doesn't exist"
        })
    }

    const isValidPassword = await bcrypt.compare(password,user.password)

    if(!isValidPassword) {
        return res.status(400).json({
            message:"Invalid Credentials"
        })
    }

    const token = jwt.sign({id:user._id,username:user.username},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )

    res.cookie("token",token)

    res.status(200).json({
        message:"User logged in successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

const logout = async (req,res) => {
    const token = req.cookies.token

if(token) {
 
    const decoded = jwt.decode(token);

    await blacklistTokenModel.create({
        token,
        expiresAt:new Date(decoded.exp * 1000)
    })

    res.clearCookie("token")

    res.status(200).json({
        message:"User logged out successfully"
    })
}
}

const getMe = async (req,res) => {
    const {id} = req.user;
   
    const user = await userModel.findById(id)

    return res.status(200).json({
        message:"User fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })

}

export default {register,login,logout,getMe}