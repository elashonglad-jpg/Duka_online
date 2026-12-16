import express from "express"
import { 
    getAllproducts,
    getOneProduct,
    filteredProductsByCategory,
    addProducts,
    updateProduct,
    deleteProduct
   } from "../Controller/productController.js"

   const route = express.Router(); 
   
   route.get("/all-products", getAllproducts)
   route.get("/:id", getOneProduct)
   route.get("/", filteredProductsByCategory)
   route.post("/add",addProducts)
   route.put("/update/:id",updateProduct)
   route. delete("/delete",deleteProduct)

   export default route