//model
const Admin = require("../models/Admin.model");
//validation
const adminschema = require("./validation/admin.validation");
//jwt 
const jwt = require("jsonwebtoken");
const signToken = (id) => {
    return jwt.sign({id}, process.env.SK_JWT,{expiresIn:"7d"});
}
//login controller

//export 