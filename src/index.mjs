import express from "express";
import { createUserValidationSchema,createProductValidationSchema } from "./utils/validationSchema.mjs";
import { validationResult,matchedData , checkSchema } from "express-validator";
import userRoutes from "../src/Routers/userRoutes.mjs";
import productRoutes from "../src/Routers/productRoutes.mjs";
import cookieParser from "cookie-parser";
import session from "express-session";
const app = express();

 
  app.use(express.json());
   app.use(cookieParser("partha"));
   app.use(session({
      secret : "code io",
      saveUninitialized : false , 
      resave : false,
      cookie : {
         maxAge : 60000*60
      }
   }));
  app.use(userRoutes);
  app.use(productRoutes);



 app.use((req,res)=>{
    res.send("page not found")
 });

 const PORT = 3000;

 app.listen(PORT , ()=>{
    console.log(`Server is waiting at the port ${PORT}`);
 });