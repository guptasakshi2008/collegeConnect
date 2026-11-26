const crypto = require('crypto');
const {transporter} = require('../utils/mailer');


const sendOtp = async(req,res)=>{
      const otp = crypto.randomInt(100000,1000000).toString();

      req.session.otp = otp;
      console.log("Generated OTP:", req.session.otp);
      req.session.otpExpiry = Date.now() + 5 * 60 * 1000;
  await transporter.sendMail({
    from:`"College Connect" <${process.env.Email_user}>`,
    to:req.body.email,
    subject: `Password Reset OTP – College Connect` ,
    text:
  `Hello,
  We received a request to reset your College Connect account password.

  Your One-Time Password (OTP) is: ${otp}


  This OTP is valid for 5 minutes. Please enter it on the password reset page to verify your identity.


  Important: Do not share this OTP with anyone.

  If you did not request a password reset, please ignore this email.

  
  Regards,
  College Connect Team`

  })
  return res.render('verifyOtp');
}

module.exports={sendOtp};
