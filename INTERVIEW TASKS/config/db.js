const mongoose = require('mongoose');

const db = () =>{
    mongoose.connect('mongodb://localhost:27017/MockExam').then(()=>{
        console.log("Db Connected...");
    }).catch((err)=>{
        console.log("Error In Db");
    })
}

module.exports = db;