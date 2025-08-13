import { userregister,userdetails, userdelete, userupdate } from "../controllers/usercontroller.js";
import express from "express"
const router = express.Router()
//api to register 
router.post('/register',userregister)
//api to get
router.get('/details',userdetails)
//api to delete 
router.delete('/delete/:id',userdelete)
//api to update
router.put('/update/:id',userupdate)
export default router