require('dotenv').config()


const jwt = require('jsonwebtoken');
const auth = async(req,res,next)=>{
  try{
    const token=req.cokkies.jwt;
    const verifyuser = jwt.verify(token,SECRET_KEY);
    next();
  }catch(err){
    console.log(err);
  }
}

module.exports={auth};