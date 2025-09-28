import bcrypt from 'bcrypt';
import { User } from '../models/user.js';

 const verifyAndResetPass = async (req, res, next) => {
    const user=await User.findOne({email:req.body.email});
    if(!user){  
        let err=new Error("User NOt Found");
        err.status=404;
        return next(err);       
    }

    if(user.resetPassword!==parseInt(otp))
    {
        let err=new Error("Invalid OTP");
        err.status=400;
        return next(err); 
    }

    if(user.resetOTPExpiry<Date.now())
    {
        let err=new Error("OTP Expired");
        err.status=400;
        return next(err); 
    }

    user.resetPassword=null;
    user.resetOTPExpiry=null;

    return true;
}

export { verifyAndResetPass };