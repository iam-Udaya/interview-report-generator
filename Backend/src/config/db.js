import mongoose from "mongoose";
import dns from "node:dns"

dns.setServers(["1.1.1.1"])

const connectDB = async ()=> {
 
    try {
      await mongoose.connect(process.env.MONGO_URI)

       console.log("Database connected successfully");
    } catch(e) {
        console.log("MongoDB connection Error:",e.message);
        process.exit(1);
    }
    
}

export default connectDB