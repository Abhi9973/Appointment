import mongoose from "mongoose";

const MessageSchema = mongoose.Schema({
    name : {
        type : String,
        required: true
    },
    email : {
        type : String,
        reequired : true
    },
    subject : {
        type : String,
        required: true
    },
    category : {
        type : String,
        reequired : true
    },
    message : {
        type : String,
        required: true
    }
});


export default mongoose.model('MessagesData' , MessageSchema);