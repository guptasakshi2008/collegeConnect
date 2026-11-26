const {createUser,findUser}= require("../Model/student");
const bcrypt = require('bcrypt');

const signup = async(req,res)=>{
  const {name,email,department,password,confirmpassword}=req.body;
 if(password !== confirmpassword){
    return res.status(400).render('signup', {
        error: 'Password and Confirm Password do not match'
    });
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    return res.status(404).render('signup',{
      error:'Please enter email in required format'
    });
  }

    if(!/^[A-Za-z ]+$/.test(name)){
      return res.status(404).render('signup',{
        error:'Please enter a valid name'
      })
    }

    if(!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*_]).{8,}$/.test(password)){
      return res.status(404).render('signup',{
        error:'Password must contain uppercase,lowercase,special character and atleast contain 8 characters'
      })
    }
  
  try{
    await createUser({name,email,department,password});
    res.render('login');
  }catch(err){
      if (err.code === 11000) {
        return res.status(400).render('signup', {
            error: 'This email is already registered. Please login'   
        });
         }
   return res.status(500).send("Something went wrong");   
 
};
}

const login = async(req,res)=>{
  const {email,password} = req.body;
  try{
    const student = await findUser({email});
    if(!student) {
            return res.status(401).render('login', {
                error: 'Invalid password or email'
            });
        }
        const isMatch = await bcrypt.compare(password, student.password);
    if(!isMatch){
      return res.status(404).render('login',{
        error:'Invalid password or email'
      });
    }
    return res.render('signup')
  }catch(err){
    console.log(err);
  }
}
module.exports = {signup,login};