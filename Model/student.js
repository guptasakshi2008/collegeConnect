
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config()


const studentSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true},
  email:{
    type:String,
    required:true,
    unique:true},
  department:{
    type:String,
    required:true},
  password:{
    type:String,
    required:true},
    tokens:[
      {
        token:{
          type:String,
          required:true
        }
      }
    ]
});

const student_info = new mongoose.model('student_info',studentSchema);

const createUser = async({name,email,department,password})=>{
  try{
    const passwordHash = await bcrypt.hash(password,10)
    const student = new student_info({
      name:name,
      email:email,
      department:department,
      password:passwordHash
    })
   await student.save();
  }catch(err){
    throw err;
  }
}

const findUser = async({email})=>{
  try{
    const student = await student_info.findOne({email:email});
    return student;
  }catch(err){
    console.log(err);
    throw err;
  }
}

studentSchema.methods.generateAuthToken = async function(){
  try{
    const token = jwt.sign({id:this._id.toString()},process.env.SECRET_KEY);
    this.tokens = this.tokens.concat({tokens:tokens});
    await this.save();
    return token;
  }catch(err){
    res.send(err);
  }
} 

module.exports={createUser,findUser,student_info};
