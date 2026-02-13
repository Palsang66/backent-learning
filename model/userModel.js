const mongoose = require("mongoose");
const schema = mongoose.Schema({
    firstName:{
        type:String,
        required:true
        },
        lastname:{
            type:string,
            required:true

        },
        email:{
            type:string,
            required:true
        },
        password:{
            type:string,
            required:true
        },
        isadmin:{
            type:string,
            required:false
        },
   })
module.exports =mongoose.model("user,userschema");   
