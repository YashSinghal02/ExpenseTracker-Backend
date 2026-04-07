import { Expense } from "../Models/expensetracker.model.js";

// getdata

const getdata=async(req,res)=>{
    try {
        // sort date: -1 means in Descending (newest first) other wise Mongo returns random / insertion order.
        const showexpense=await Expense.find().sort({ date: -1 });
        res.status(200).json({message:"Expense Show Successfully",data:showexpense});
    } catch (error) {
        console.log("Error in get controller:",error)
        res.status(500).json({message:"Internal Server Error",error: error.message});
    }
}

// post data

const createdata=async(req,res)=>{
    try {
        const {title,category,amount,date}=req.body;
        if(!title || !category || !amount ){
            return res.status(400).json({message:"All Fields are requried"});
        }
        const createexpense=await Expense.create({title,category,amount,date})
        res.status(201).json({message:"Expense Show Successfully",data:createexpense})
    } catch (error) {
        console.log("Error in post controller:",error)
       res.status(500).json({message:"Internal Server Error",error: error.message}); 
    }
}

// Delete data

const deletedata=async(req,res)=>{
    try {
        const{id}=req.params;
    if(!id){
        return res.status(400).json({message:"Id must requried"});
    }
    const deleteexpense=await Expense.findByIdAndDelete(id)
    res.status(200).json({message:"Deleted Expense Successfully",data:deleteexpense})
    } catch (error) {
        console.log("Error in delete controller:",error)
         res.status(500).json({message:"Internal Server Error",error: error.message});  
    }
}


// Edit data

const editdata=async(req,res)=>{
    try {
        const {id}=req.params;
        if(!id){
          return res.status(400).json({message:"Id must requried"});  
        }
        const {title,category,amount,date}=req.body;
        // new: true for exaple user hase amont 200 then updaet 500 the database the amoutnt chnage but not the ui some times so new true directly change change the amount in both UI and Database
        const editexpense=await Expense.findByIdAndUpdate(id,{title,category,amount,date}, { new: true });
        res.status(200).json({message:"Edit Expense Successfully",data:editexpense})
    } catch (error) {
       console.log("Error in edit controller:",error)
         res.status(500).json({message:"Internal Server Error",error: error.message});  
    }
}

// get one

const getexpensebyid=async(req,res)=>{
    try {
        const{id}=req.params;
    if(!id){
          return res.status(400).json({message:"Id must requried"});  
        }
        let expense=await Expense.findById(id);
        res.status(200).json({message:"Get Expense By Id Successfully",data:expense})
    } catch (error) {
       console.log("Error in getexpensebyid controller:",error)
         res.status(500).json({message:"Internal Server Error",error: error.message});  
    }
}

export{getdata,createdata,deletedata,editdata,getexpensebyid}