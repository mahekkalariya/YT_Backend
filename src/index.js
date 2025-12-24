

import dotenv from "dotenv"
import connectDB from "./db/index.js";
import { app } from "./app.js"; // Assuming you export the app instance from a separate file

dotenv.config()

const startServer = async () => {
    try {
        await connectDB();
        app.listen(process.env.PORT || 3000, () => {
            console.log(`Server is running on port: ${process.env.PORT || 3000}`);
        });
        console.log("Server started successfully after database connection.");
    } catch (error) {
        console.error("MONGO DB connection failed or server failed to start:", error);
        // Exit the process if the connection fails
        process.exit(1); 
    }
};

startServer();










/*
import express from "express"
const app=express()

;(async  () =>  {
    try{
       await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
       app.on("error",()=>{
        console.log("ERROR:",error);
        throw error
        
       })

       app.listen("process.env.PORT",()=>{
        console.log(`App is listening on port ${process.env.PORT}`);
        
       })


    }catch(error){
      console.error("Error:",error)
      throw error
    }
})()
    */