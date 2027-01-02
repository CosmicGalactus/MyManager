import mongoose from "mongoose"
import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import errorHandler from './middlewares/errors.middleware.js'

const app = express()
  
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials : true
}))

app.get("/health", (req, res) => res.json({ alive: true }))

app.use("/api/v1", (req, res, next) => {
    if (mongoose.connection.readyState === 1) return next()
    res.set("Retry-After", "60").status(503).json({
        message: "Account storage is temporarily unavailable. Try again later or use the local list."
    })
})
app.get("/api/v1/ready", (req, res) => res.json({ ready: true }))

app.use(express.json({limit: "16kb" }))
app.use(express.urlencoded({extended:true, limit:"20kb"}))
app.use(express.static("public"))
app.use(cookieParser())


import { userRouter } from "./routes/user.routes.js"
import {taskRouter} from "./routes/task.routes.js"

app.use("/api/v1/user", userRouter)
app.use("/api/v1/task",taskRouter)

app.use(errorHandler);

export { app }