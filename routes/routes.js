import express from 'express'
const router = express.Router()
import {home,tester} from '../controllers/controller.js'

router.get("/",home)
router.get("/tester",tester)

export default router