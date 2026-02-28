import express from "express"
import { getAllAssignment, runAssignment, singleAssignment } from "../controller/assignment.js"
import { isAuth } from "../utills/isAuth.js"
const router=express.Router()
router.get("/all",isAuth,getAllAssignment)
router.get("/:id",isAuth,singleAssignment)
router.post("/:assignmentId/run",isAuth,runAssignment)


export default router