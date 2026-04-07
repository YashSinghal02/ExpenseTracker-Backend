import { createdata, deletedata, editdata, getdata, getexpensebyid } from "../Controllers/expensetracker.controller.js";
import express from 'express'

const Route=express.Router();

// get
Route.get("/expenseget",getdata)

// Create
Route.post("/expensecreate",createdata)

// /Delete
Route.delete("/expensedelete/:id",deletedata)

// Edit
Route.put("/expenseedit/:id",editdata)

// getexpensebyid
Route.get("/expenseget/:id",getexpensebyid)

export default Route
