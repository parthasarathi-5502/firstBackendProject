 // middleware to find the id
import { users } from "./data.mjs";
 export const getUserIndex = (req,res , next)=>{
    const id = parseInt(req.params.id);
     if(isNaN(id)){
        return res.status(400).send({message: "Invalid type , User Not Found!"});
     }
     const userIndex = users.findIndex((usr)=>usr.id === id);
     if(userIndex === -1){
        return res.status(400).send({message: "User Not Found!"});
     };
     req.userIndex = userIndex;
     next();
 };

 export const getId = (req,res,next)=>{
     const id = parseInt(req.params.id);
         if(isNaN(id)){
             return res.send({message: "this is an invalid type"});
         }
         req.id = id;
         next();
 }