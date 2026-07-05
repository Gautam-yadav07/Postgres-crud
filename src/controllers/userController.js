import { createUserService, deleteUserService, getAllUserService, getUserByIdService, updateUserService } from "../models/userModel.js";

const handleResponse = (res, status, message, data=null)=>{
    res.status(status).json({
        status,
        message,
        data,
    })
}


export const createUser = async(req, res, next)=>{
     const {name, email} = req.body;

     try {
        const newUser = await createUserService(name, email);
        handleResponse(res, 201, "User created successfully", newUser)
     } catch (error) {
        next(error)
     }
}


export const getAllUsers = async(req, res, next)=>{
    try {
        const users = await getAllUserService();
        handleResponse(res, 200, "Users fetched succesfully", users)
    } catch (error) {
        next(error)
    }
}



export const getUserById = async(req, res, next)=>{
    try {
        const user = await getUserByIdService(req.params.id)
        if(!user) return handleResponse(res, 404, "user not found")
        handleResponse(res, 200, "User details fetched successfully", user)
    } catch (error) {
        next(error)
        
    }
}

export const updateUser = async(req, res, next)=>{
    const {name, email} = req.body
    const id = req.params.id;
    try {
        const updatedUser = await updateUserService(id, name, email)
        if(!updatedUser) return handleResponse(res, 404, "user not found")
        handleResponse(res, 200, "User  Updated successfully", updatedUser)
    } catch (error) {
        next(error)
    }
}


export const deleteUser = async(req, res, next)=>{
    try {
        const deletedUser = await deleteUserService(req.params.id);
        if(!deletedUser) return handleResponse(res, 404, "User not found")
            handleResponse(res, 200, "User deleted succesfully")
    } catch (error) {
        next(error)
        
    }
}