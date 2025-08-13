import mongoose from "mongoose";

const profileSchema = mongoose.Schema({
    firstName : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
        required : true
    },
    phoneNumber : {
        type : String,
        required : true
    },
    emailId : {
        type : String,
        required : true
    },
    city : {
        type : String,
        required : true
    },
    country : {
        type : String,
        required : true
    },
    image : {
        type : String,
    }
})

export default mongoose.model("profileData" , profileSchema);