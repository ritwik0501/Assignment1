import  type {Request,Response} from "express"
import express from "express";
import session from "express-session";
import passport from "passport";

import apiRoute from "./routes/index.ts"


import "dotenv/config"

const app=express();
app.use(express.json());

app.use(session({ secret: process.env.GOOGLESECRET||"secret", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

app.get("/",(req:Request,res:Response)=>{
    res.status(201).json({
        success:true,
        message:"Server is on"
    })
})

app.use("/api",apiRoute);

app.listen(3000,()=>{
    console.log("server  is runnig");
    
})