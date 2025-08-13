import mongoose from "mongoose";


const registerUser = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    mail:{
        type:String,
        required:true,
        match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})

export default mongoose.model('registerUser', registerUser);

