const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
        trim:true
    },

    collegeId:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },

    role:{
        type:String,
        enum:["student","vendor","admin"],
        default:"student"
    }

},{
    timestamps:true
});

module.exports=mongoose.model("User",userSchema);