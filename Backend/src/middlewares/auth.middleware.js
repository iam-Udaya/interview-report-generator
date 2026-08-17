import blacklistTokenModel from "../models/blacklist.model.js"
import jwt from "jsonwebtoken"

const authUser = async (req,res,next) => {

 try{

    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({
            message:"Token not provided"
        });
    }

    const isblacklistedToken = await blacklistTokenModel.findOne({
        token
    })

    if(isblacklistedToken) {
        return res.status(401).json({
            message:"Token Expired"
        })
    }
  
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        req.user = decoded

        next();

    } catch(e) {
      console.log("Invalid Token:",e);

      return res.status(401).json({
        message:"Invalid Token"
      })
      
    }
}

export default {authUser}