const mongoose = require('mongoose');
const { types } = require('node:util');
const userSchema = mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true,
    },
    email:{
        type:String,
        require:true,
        unique:true,
    },
    password:{
        type:String,
        require:true,
    },
    status:{
        type:String,
        require:true,
    },
    role:{
        type:String,
        enum:['admin',"user"],
        default:'admin',
    }
    
})

const userModel = mongoose.model('user',userSchema);
module.exports = userModel;