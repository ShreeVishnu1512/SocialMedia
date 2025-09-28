import mongoose from "mongoose";
import bcrypt from "bcrypt";
import express from 'express';

const app = express();
app.use(express.json()); // Add this line to parse JSON request bodies

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        minLength: [4, "Username should have more than 4 characters"],
 
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "Please fill a valid email address"]
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    confirmPassword: {
        type: String,
        validate: {
            validator: function (value) {
                return value === this.password;
            },
            message: 'Passwords do not match',
        },
    },
    resetPassword:{
        type: String,
        default: null,
    },
    resetOTPExpiry:{
        type: Date,
        default: null,
    }
},{timestamps: true});

userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10); // hash before saving
  }
  this.confirmPassword = undefined; // remove confirmPassword
  next();
});

userSchema.methods.isPasswordMatch = async function(password) {
  return await bcrypt.compare(password, this.password); // compare input with stored hash
}


export const User = mongoose.model('User', userSchema);