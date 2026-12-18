import { getAllUserServices,
         getUserProfileService,
         getUsersByRoleService } 
          from "../services/userService.js";

import bcrypt from "bcryptjs";

//import database from "../Db/database.js";
//const users = database.users

//get all users
export const getAllUsers = async (req, res) => {
    try {
        const users = await getAllUserServices()
        return res.status(200).json({"Message": "Success", "users": users})
         //const result = await pool.query(` SELECT * FROM users  `);
         return res.json(result.rows)

    } catch (error) {
        return res.status(400).json({"error": `An error occured ${error.Message}`})
    
    }    
    }
   



//get user profile
export const getUserProfile =  async(req, res) => {
    try {
         //user id
    const { id } = req.params
    const UserProfile = await getUserProfileService(id)
    return res.status(200).json({"message": "success", "profile": UserProfile})
    //find the user
        
    } catch (error) {
        console.log.status(400).json({"message": "Failed", "error": error})
        
    }
   

    /*const result = await pool.query(
        `SELECT * FROM users WHERE userid = $1`,[id] )*/

    //const user = users.find((u) => u.id === Number(id))
    //check if user exists

    /*if (result.rows.length === 0) {
        return res.status(404).json({error:"User not found"})
    }*/
    //if exist return the user profile
    return res.json(result.rows[0])
}

//get user by role
export const getUsersByRole = async (req,res) => {
    
    try {
        const { role } = req.params
        const users = await getUsersByRoleService(role)
        return res.status(200).json({"message": "success", "users": users})
        
    } catch (error) {
        console.log(error)
        return res.status(400).json({"message": "Failed", "error": error})
        
    }
    //const usersByRole = users.filter((u) => u.role === role)
    
    /*const result = await pool.query(
        `SELECT * FROM users WHERE role =$1`,[role])*/

        if(result.rows.length === 0) {
            return res.status(400).json({
                "error": `role of ${role} does not exixt`
            })
        }
    //return res.json(result.rows)
}

//add new user
export const addUser = async (req, res) =>{
    const {username, fullname, email, password, role} = req.body;
    //field validation
    if ( !username || !fullname || !email || !password || !role ) {
        return res.status(404).json({error: "All fields are required!!"})
    }
    //hashing the password
    const hashedPassword = await bcrypt.hash(password, 12);


    const result = await pool.query(
        `INSERT INTO users (username, fullname, email, password, role)
        VALUES($1, $2, $3, $4, $5)
        RETURNING *`, [username, fullname, email, password, role]
    )


    //users.push(newUser);
    return res.status(201).json({
        Message: "User was added succesfully!!",
        "result": result.rows[0]
    })
}

//update a user
export const updateUser = (req, res) => {
    const { id } = req.params
    const {newfullname, newemail, newrole, is_active} = req.body
    const user =  users.find((u) => u.id ===Number(id))

    if(newfullname){
        user.fullname = newfullname
    }
    if(newemail){
        user.email = newemail
    }
    if(newrole){
        user.role = newrole
    }
    if(is_active){
        user.is_active = is_active
    }
    return res.json(users)

} 

//delete a user
export const deleteUser = (req, res) => {
    //user id from request params
    const userId = req.params.id
      //returns the index if that user
    const userIndex =users.findIndex((user) => user.id === Number(userId))
    const deletedUser = users.splice(userIndex)
    return res.json ({
        Message : "User deleted successfully",
        user: deleteUser [0]
    })



}
