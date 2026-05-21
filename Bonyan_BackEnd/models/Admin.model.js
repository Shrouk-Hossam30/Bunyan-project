const mongoose  = require("mongoose");
const bcrypt = require ("bcrypt");

const adminSchema = new mongoose.Schema({
    username :{
        type:string ,
        required: true ,
    },
    email : {
         type:string ,
        required: true ,  
    },
    password :{
           type:string ,
        required: [true , "password is required"] ,
        minlength:[6 , "password must be 6 characters long"],
        select :false ,
    },
},
{timestamps:true},
);
//Hooks
adminSchema.pre("save" , async function (next)  {
if(!this.isModified("password"))return next () ;
this.password =  await bcrypt.hash(this.password,10)
})
adminSchema.methods.comparepassword = async function(matched){
return await bcrypt.compare(matched , this.password)
};
//model

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;