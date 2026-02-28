import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import { connectDb } from "./db/db.js"
import cors from "cors"
dotenv.config()
const app=express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
const port=process.env.PORT
import userRouter from "./router/userRout.js"
import assignmentRout from "./router/assignmentRout.js"
import hintRout from "./router/hintRout.js"
app.use("/api/user",userRouter)
app.use("/api/assignment",assignmentRout)
app.use("/api/hint",hintRout)


connectDb().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}).catch(err => {
  console.error(" DB connection failed:", err);
});