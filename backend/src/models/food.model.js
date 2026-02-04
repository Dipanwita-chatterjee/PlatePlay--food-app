const mongoose=require('mongoose');
const foodSchema=new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    video:{
        type: String,            //will be saving URL, thats why string
        required:true,
    },
    description:{
        type:String,
    },
    foodpartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodpartner"
    },
    likesCount:{
        type:Number,
        default:0
    }
})

const foodModel=mongoose.model("food",foodSchema);

module.exports= foodModel;