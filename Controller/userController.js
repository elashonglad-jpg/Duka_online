import database from "../Db/database.js";
const users = database.users

//get all users
export const getAllUsers = (req, res) => {
    return res.json(users)
}

//get user profile
export const getUserProfile = (req, res) => {
    //user id
    const { id } = req.params
    //find the user
    const user = users.find((u) => u.id === Number(id))
    //check iduser exist
    if(!user){
        return res.status(404).json({error:"user not found"})
    }
    //if exist return the user profile
    return res.json(user)
}

//get user by role
export const getUsersByRole = (req,res) => {
    const { role } = req.params
    const usersByRole = users.filter((u) => u.role === role)
    return res.json(usersByRole)
}

//add new user
export const addUser = (req, res) =>{
    const {fullname, email, role, is_active} = req.body;
    if (!fullname || !role || !email || !is_active ){
        return res.status(404).json({error: "All fields are required!!"})
    }
    const newUser = {
        id: users.length++,
        fullname,
        email,
        role,
        is_active
    }

    users.push(newUser);
    return res.status(201).json({
        Message: "User was added succesfully!!",
        users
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
