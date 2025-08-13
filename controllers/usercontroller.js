import user from "../models/usermodel.js";
export const userregister = async (req,res)=>{
    const data = new user(req.body)
    const saveddata = await data.save()
    res.status(201).json({
        "message":"data inserted successfully",
        saveddata
    })
}
export const userdetails = async(req,res)=>{
    const data = await user.find()
    res.status(201).json({
        "message":"fetched all details",
        data
    })
}
export const userdelete = async(req,res)=>{
    const {id} = req.params
    const data = await user.findByIdAndDelete({"_id":id})
    res.status(201).json({
        "message":"deleted successfully",
        data
    })
}
export const userupdate = async (req,res)=>{
    const {id} = req.params
    const {name,password}=req.body
    const data = await user.findByIdAndUpdate(id,{ name , password },{ new:true })
    res.status(201).json({
        "message":"updated successfully",
        data
    })
}