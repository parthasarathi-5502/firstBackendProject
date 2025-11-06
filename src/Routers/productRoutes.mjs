import { Router } from "express";
import { products } from "../utils/data.mjs";
import { validationResult,checkSchema,matchedData } from "express-validator";
import { createProductValidationSchema } from "../utils/validationSchema.mjs";
import { getId } from "../utils/middlewares.mjs";
const router = Router();

 // GET method for products
 router.get('/api/products',(req,res)=>{
   req.session.visited = true;
   res.send(products);
 });

   // GET method - Route parameters for products
  router.get('/api/products/:id',getId ,(req,res)=>{
     const id = req.id;
    // console.log(id);
     const product = products.find((pro)=>pro.id == id);
     if(!product){
         return res.send("Product not found");
     }
     res.send(product);
  });
 

  
 // POST method for products
 router.post('/api/products',
   checkSchema(createProductValidationSchema),
   (req,res)=>{
      const result = validationResult(req);
      if(!result.isEmpty()){
         return res.status(400).send({error : result.array()});
         
      }

   const body = matchedData(req);
   if(products.find((usr)=>usr.productName == body.pro_name)){
      return res.status(404).send("Product already exits");
   }
   const newProduct = {id: products[users.length-1].id +1 , ...body};
   console.log(newProduct);
   products.push(newProduct);
   res.send(products);
 });

 export default router;