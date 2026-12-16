import express from  "express"
import { getAllCategories, getOneCategory, getOneCategoryAndProduct } from "../Controller/categoryController.js"


const route = express.Router();

//endpoints

route.get("/all", getAllCategories)//http://localhost:3001/categories/all
route.get("/getone/:id", getOneCategory)//http://localhost:3001/categories/getone/1
route.get("/category/:id", getOneCategoryAndProduct)//localhost:3001/categories/category/1


export default route