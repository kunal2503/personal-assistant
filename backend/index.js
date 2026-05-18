const express = require("express");
const connectDB = require("./config/db").connectDB;

const app = express();

const PORT  = process.env.PORT || 3000;

connectDB()
.then(()=>{
    console.log("Connected to database successfully");
}).catch((error)=>{
    console.log("Error while connecting to database", error);
});

app.get("/", (req,res)=>{
    console.log("Hello word");
}) 

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
})