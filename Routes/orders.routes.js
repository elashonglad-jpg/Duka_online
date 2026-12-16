import express from "express";
import { getAllOrders, customerOrders, getOneOrder } from "../Controller/orderController.js"

const route = express.Router()

//endpoint routes
route.get("/all", getAllOrders)//http://localhost:3001/orders/all
route.get("/customer/:id", customerOrders)//http://localhost:3001/orders/customer/2
route.get("/order/:id", getOneOrder)

export default route