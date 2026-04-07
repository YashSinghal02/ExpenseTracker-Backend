import EventEmitter from 'events'
import express from 'express'

const newEvent=new EventEmitter();

const server=express();

newEvent.on("login",(name,email)=>{
    console.log(`${name} is login with ${email}`)
})

newEvent.on("login",()=>{
    console.log("Call a 3rd party app")
})

newEvent.on("deleteAccount",()=>{
    console.log("User Logout")
})

newEvent.on("deleteAccount",()=>{
    console.log("Delete data of user from database")
})

server.get("/",(req,res)=>{
    const name="Yash";
    const email="y@y.com"
    newEvent.emit("login",name,email);
    res.send("Server is running")
})

server.listen(3002,()=>{
    console.log("Server running on port 3002")
})