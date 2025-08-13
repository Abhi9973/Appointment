import express from 'express';
import registerUser from './Schema.js'
import mongoose  from 'mongoose';
import cors from 'cors';
import MessagesData from './MessageSchema.js';
import profileData from './ProfileSchema.js';
import appointmentData from './AppointmentSchema.js';
import Doctordatas from './DoctorSchema.js';
const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));


app.use(express.json());

mongoose.connect("mongodb+srv://abhay13042003:ab13ha04y2003@clusterone.3sdyx.mongodb.net/", {
}).then(()=>{
    console.log("mongoDB connected Successfully...");
})
.catch(err =>{
    console.log(err);
})

app.post('/register' , async (req, res)=>{
    const {name , mail , password} = req.body;
    if(!name || !mail || !password){
        return res.json({
            message : "All field are Required...",
            success : false
        })
    }
    else if(await registerUser.findOne({mail})){
        return res.json({
            message : "User Already Exist...",
            success : false
        })
    }
    else if(password.length < 8){
        return res.json({
            message : "Use Atleast Password of length 8...",
            success : false
        })
    }
    else{
        const newUser = new registerUser({name , mail , password});
        newUser.save()
        return res.json({
            message : "Register Successfully...",
            success : true
        })
    }
});


app.post('/login' ,async (req, res) => {
    const {mail , password} = req.body;
    const userDB = await registerUser.findOne({mail , password});
    if(!userDB){ //if not exits in database;
        return res.json({
            message : "Username Doesn't Exist...",
            success : false
        })
    }
    else{
        return res.json({
            message : "Login Successfull...",
            success : true
        })
    }
});


app.post('/messagePage' ,async (req , res)=>{
    const {name , email , subject , category , message} = req.body;
    if(!name || !email || !subject || !category || !message){
        return res.json({
            message : "All field are Required...",
            success : false
        })
    }
    else{
        const newData = new MessagesData({name , email , subject , category , message});
        newData.save();
        return res.json({
            message : "Send Message Successfully...",
            success : true
        })
    }
})

app.get('/profile' , async (req, res)=>{
    try{
        const user = await profileData.find();
        return res.json({
            user
        })
    }
    catch(err){
        console.log(err);
    }
})

app.put('/profile' , async (req, res)=>{
    const {emailId , ...updateData} = req.body;
    const user = await profileData.findOneAndUpdate(
        { emailId },            // Search criteria
        { $set: updateData },   // Data to update
        { new: true, upsert: true } // Create if not found
    );
    return res.json({
        message : "Update Infomation Successfully...",
        success : true,
        user
    })
});


app.post('/appointment', async (req,res)=>{
    const {name, email,phone, issue, category ,date}  = req.body;
    if(!category){
        return res.json({
            message : "Category is Required...",
            success : false
        })
    }
    else{
        const newUser = new appointmentData({name, email,phone, issue, category ,date})
        newUser.save()
        return res.json({
            message : "Send Data Successfully...",
            success : true
        })
    }
})


app.post('/doctor' , async(req , res) => {
    try{
        const {name} = req.body;
        const user = await Doctordatas.findOne({name});
        return res.json({
            user
        })
        console.log(user);
    }
    catch(err){
        console.log(err);
    }
})




    


app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

