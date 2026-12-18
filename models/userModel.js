import pool from "../Db/db.js"

//get all users
export const getAllUsersModel = async () => {
    const result = await pool.query(` SELECT * FROM users  `);
    return result.rows
}

//get user profile
export const getUserProfileModel = async (id) => {
     //find the user
    const result = await pool.query(
        `SELECT * FROM users WHERE userid = $1`,[id] )
        if (result.rows.length === 0) {
        throw new Error ("User not found!!")
    }
    return result.rows[0]
}

//get user by role
export const getUsersByRoleModel = async (role) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE role =$1`,[role])
        if(result.rows.length === 0) {
            throw new Error (`User with ${role} does not exist`)
        }
        return result.rows

}

//insert user into the users table
export const addUserModel = async (username, fullname, email, passwordhash, role) => {
     
}