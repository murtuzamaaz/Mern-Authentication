import express from "express"
import cors from "cors"
import 'dotenv/config'
import cookieParser from "cookie-parser";
import connectDB from './config/mongodb.js'
import authRouter  from "./routes/authroutes.js";
import userRouter from "./routes/userRoutes.js";

const app=express()
const port=process.env.PORT || 4000
connectDB()

app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",  // your React/Vue/Angular dev server
    methods: "GET,POST,PUT,DELETE",
    credentials:true}))


app.get('/',(req,res)=>res.send("API Working fine"));
app.use('/api/auth',authRouter)
app.use('/api/user',userRouter)

app.listen(port,()=>console.log(`server started on port:${port}`));
