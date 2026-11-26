const express = require('express');
const route = express.Router();

const {signup,login} = require("../Controller/student");
const {sendOtp,verifyotp}= require('../Controller/otp');
const {resetPassword}= require('../Controller/resetPassword');
const {auth} = require('../middleware/auth');

console.log({
    sendOtp: typeof sendOtp,
    verifyOtp: typeof verifyotp,
    resetPassword: typeof resetPassword
});
route.get('/',(req,res)=>{
  res.render('login');
})

route.get('/signup',(req,res)=>{  
  res.render('signup');
})

route.get('/verifyotp',(req,res)=>{
  res.render('verifyotp', { email });
})

route.get('/forgetPassword',(req,res)=>{
  res.render('forgetPassword');
})

route.get('/resetPassword',(req,res)=>{
  res.render('resetPassword');
})
route.post('/signup',signup);
route.post('/',login);
route.post('/forgetPassword',sendOtp);
route.post('/verifyotp',verifyotp);
route.post('/resetPassword',resetPassword);
route.get('/resetPassword',auth,(req,res)=>{
  res.cookie('jwt',token,{
  expires:new Date(Date.now()+180000),
  httpOnly:true,
})
  res.render('resetPassword');
})

module.exports=route;