const User = require('../../models/user');
const bcrypt = require('bcrypt')
const {generateToken}=require('../../config/jwt/jwt');


const AdminRegister = async(req,res)=>{
    try{
       const {username,email,password,confirmPassword,status} = req.body;
        

       if(!username || !email || !password ||!confirmPassword || !status){
            return res.json({
                'massage':"All feilds Are Required...",
            })
       }
        if(username || email || password ||confirmPassword || status){
            return res.json({
                'massage':"User Aldready Exist...",
            })
       }
       
       if(password != confirmPassword){
             return res.json({
                'massage':"Password And Confirm Pasword Dont Match Please try Again...",
            })
       }

       const hashPass =await bcrypt.hash(password,10)
        await User.create({username,password:hashPass,email,status});
    
        return res.status(201).json({
        "massage ":'user successFully Created...',
    })

    }catch(err){
        return console.log('error while Register')
    }
}

const loginPage = async(req,res)=>{
    try{
        const {username,password} = req.body;
        
        if(!username || !password){
            return res.json({
                "massage":"All Feilds Are Required.."
            })
        }
        
        const user = await User.find({username});
        console.log(user);
        
        if(!user){
            return res.status(401).json({
                "massage":"User Not found.."
            })
        }
        
        
        const isMatch = await bcrypt.compare(password,password);
        console.log(isMatch);

        return res.status(200).json({
            'massage':"user Login Successfully..",
            
        })
        
    }catch(err){
        return res.status(404).json({
            "massage":"error while login"
        })
    }
}

module.exports = {AdminRegister,loginPage}