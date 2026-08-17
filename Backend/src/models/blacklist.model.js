import mongoose from "mongoose";

const blacklistTokenSchema= new mongoose.Schema({
  token:{
    type:String,
    required:[true, "Token is required"],
    unique:true
  },
  expiresAt:{
    type:Date,
    required:true,
    expires:0
  }
},{
    timestamps:true
})

const blacklistTokenModel = mongoose.model('blacklistTokens',blacklistTokenSchema)

export default blacklistTokenModel