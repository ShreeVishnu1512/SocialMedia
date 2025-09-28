import nodemailer from 'nodemailer';
import { User } from '../models/user.js';

const sendResetOTP = async (email) => { 
    const user=await User.findOne({email});
    if(!user){  
        let err=new Error("User NOt Found");
        err.status=404;
        throw err;       
    }

    const otp=Math.floor(1000+Math.random()*9000); 
    user.resetPassword = otp;
    user.resetOTPExpiry = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
    await user.save();// Generate a 4-digit OTP

    const transporter = nodemailer.createTransport({
        service: 'Gmail',
        auth: {
            user:"shreevishnu52@gmail.com", 
            pass: 'qgmb qoml wbcz okld'
        }
    }); 

      await transporter.sendMail({
    from: "shreevishnu52@gmail.com",
    to: user.email,
    subject: "Password Reset OTP",
    text: `Your OTP for password reset is: ${otp}. It expires in 10 minutes.`
  });

}

export { sendResetOTP };