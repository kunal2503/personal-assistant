const mongoose = require("mongoose");


exports.connectDB = async () =>{
    try{ 
        await mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/personal-assistant");
    } catch(error){
        console.log("Error while connecting to database", error);
    }
}

