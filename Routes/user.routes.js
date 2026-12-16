import express from "express";    
import { getAllUsers, getUserProfile, getUsersByRole, addUser, updateUser, deleteUser } from "../Controller/userController.js";
const route = express.Router();         

//create the endpoint

route.get("/all-users", getAllUsers)//http://localhost:3001/users/all-users
                                    //http://localhost:3001/users/1 
route.get("/:id", getUserProfile)//http://localhost:3001/users/:id
route.get("/role/:role", getUsersByRole)//http://localhost:3001/users/role/:role
                                        //http://localhost:3001/users/role/admin

route.post("/add-user", addUser)//http://localhost:3001/users/add-user
//POSTMAN-CODE
/*{
    "fullname": "Milla Jesso",
    "email": "millajesso@gmail.com",
    "role": "customer",
    "is_active": "true"  

}*/

route.put("/update/:id", updateUser)//http://localhost:3001/users/update/:id
route.delete("/delete/:id", deleteUser)//http://localhost:3001/users/delete/:id

export default route