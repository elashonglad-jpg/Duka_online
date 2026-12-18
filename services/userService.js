import { Result } from "pg";
import { getAllUsers } from "../Controller/userController.js";
import { getAllUsersModel,
         getUserProfileModel, 
         getUsersByRoleModel }
          from "../models/userModel.js";
//get all users
export const getAllUserServices = async() => {
    const users =await getAllUsersModel();
    if(users.length === 0){
         return []
        }
        return users

    }
    //get user profile
    export const getUserProfileService = async (userid) =>{
        const getUserProfile = await getUserProfileModel(userid);

        //error handling
        if(!UserProfile){
            return "User profile not found"
        }


        return UserProfile
    }
//get user by role
    export const getUsersByRoleService = async (role) => {
        const getUsersByRole = await getUsersByRoleModel(role)

        //error handling
        

            return users
    }
       