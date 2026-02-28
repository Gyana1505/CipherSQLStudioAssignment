import express from "express"
import { isAuth } from "../utills/isAuth.js"
import { getHint } from "../controller/hint.js"

const router=express.Router()
router.post("/:id",isAuth,getHint)


export default router