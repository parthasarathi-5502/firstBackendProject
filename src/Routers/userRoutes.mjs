import { Router } from "express";
import { users } from "../utils/data.mjs";
import { getUserIndex,getId } from "../utils/middlewares.mjs";
import { validationResult,checkSchema,matchedData } from "express-validator";
import { createUserValidationSchema } from "../utils/validationSchema.mjs";
const router = Router();

// GET request for home page displaying all the user details
router.get("/",(req,res)=>{
    res.cookie("user" , "Admin" , {maxAge: 6000*60 , signed:true});
   res.send({msg: "this is the Home Page"});
})
 /*router.get('/api/users',(req,res)=>{
  
    res.send(users);
 });*/

   // GET method - Route parameters
  router.get('/api/users/:id',getId , (req,res)=>{
   req.session.visited = true;
    const id = req.id;
    console.log(req.session.id);
     const user = users.find((users)=>users.id == id);
     if(!user){
         return res.send("User not found");
     }
     res.send(user);
  });
 

  // GET method - Query parameters

 router.get('/api/users' , (req,res)=>{
  console.log(req.signedCookies);
    console.log(req.session);
    console.log(req.session.id);
   if(req.signedCookies.user && req.signedCookies.user === "Admin"){
    const {filter,value} = req.query;
  
    if(filter && value){
      
      return  res.send(users.filter(((user)=>user[filter].includes(value))));
    }
        return  res.send(users);}
    else{
      return res.send("you are not the root user");
    }
 });

  // POST Request - Create a new User 
 router.post('/api/users',
   checkSchema(createUserValidationSchema),
   (req,res)=>{
      const result = validationResult(req);
      if(!result.isEmpty()){
         return res.status(400).send({error : result.array()});
         
      }

   const body = matchedData(req);
   if(users.find((usr)=>usr.name == body.name)){
      return res.status(404).send("User already exits");
   }
   const newUser = {id: users[users.length-1].id +1 , ...body};
   console.log(newUser);
   users.push(newUser);
   res.send(users);
 });

  // PUT  Request - Update the entire attribute
 router.put("/api/users/:id",getUserIndex,(req,res)=>{
     const   userIndex =  req.userIndex;
     const {body} = req;
     users[userIndex] = {id:req.params.id, ...body};
     res.status(200).send({message: "User Updated Successfully"});
 });

 
// PATCH Request - update the specific attribute

router.patch("/api/users/:id" ,getUserIndex, (req,res)=>{
     const  userIndex = req.userIndex ;
     const {body} = req;
   //  console.log(body);
     users[userIndex] = {...users[userIndex],...body };
    // console.log(users[userIndex]);
     res.send("Updated Successfully");
});

// DELETE method - Delete user

router.delete("/api/users/:id" , (req,res)=>{
     const userIndex =  req.userIndex;
     users.splice(userIndex,1);
     res.send("User Deleted Successfully");
});

export default router;