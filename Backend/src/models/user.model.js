import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "Username is already taken"],
        required:true,
    },
    
    email:{
        type:String,
        unique:[true, "Email already exists"],
        required:true,
    },

    password:{
        type:String,
        required:true
    }
})

const userModel = mongoose.model('users',userSchema)

export default userModel