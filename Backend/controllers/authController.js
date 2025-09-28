
import { User } from "../models/user.js";
import generateToken from "../utils/generateToken.js";
import { verifyAndResetPass } from "./verifyAndResetPass.js";
import { sendResetOTP } from "./senderOtp.js";

const signup = async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  // Basic validation
  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match." });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const user = new User({
      username,
      email,
      password,
    });

    await user.save();

    // Generate JWT token after signup
    const token = generateToken({ id: user._id });

    return res.status(201).json({
      message: "User registered successfully.",
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isMatch = await user.isPasswordMatch(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password." });
    }

    // Generate JWT token after login
    const token = generateToken({ id: user._id });

    return res.status(200).json({
      message: "Login successful.",
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }
    await sendResetOTP(email);
    return res.status(200).json({ message: "OTP sent to email if it exists." });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    await verifyAndResetPass(req.body.email, req.body.otp, req.body.newPassword);
    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export { signup, login, forgotPassword, resetPassword };
