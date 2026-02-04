const mongoose= require('mongoose');
//to connect server to database
function connectDB(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("MongoDB connected.");
    })
    .catch((err)=>{
        console.log("MongoDB connection error:",err)
    })
}

module.exports= connectDB;