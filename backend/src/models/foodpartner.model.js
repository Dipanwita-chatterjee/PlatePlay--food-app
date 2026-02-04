const mongoose=require('mongoose');
const foodpartnerSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true   // owner name
    },
    restaurantName:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required:true,
        unique:true
    },
    phone:{
        type: String,
        required: true
    },
    restaurantAddress:{
        type: String,
        required: true
    },
    password:{
        type:String,
        required:true
    }
})

const foodPartnerModel=mongoose.model("foodpartner",foodpartnerSchema);

module.exports=foodPartnerModel;