const User = require('../model/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv').config()

exports.register = async(req , res) => {
    try{
        // Fetch data
        const {name , email , password , accountType } = req.body

        // Validation
        if(!name || !email || !password) {
            return res.status(400).json({
                sucess:false,
                message:"All feilds are required"
            })
        }

        // Check existing user
        const existingUser = await User.findOne({email})

        if(existingUser) {
            return res.status(409).json({
                sucess:false,
                message:"User already exists"
            })
        }

        // Hash password
        const hashPassword = await bcrypt.hash(password , 10)

        // Create a user
        const newUser = await User.create({
            name,
            email,
            password:hashPassword,
            accountType 
        })

        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            data: newUser
        });
    }
    catch(err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

exports.login = async(req , res) => {
    try{
        // Fetch data
        const {email , password} = req.body

        // Validation
        if(!email || !password) {
            return res.status(400).json({
                sucess:false,
                message:"All feilds are required"
            })
        }

        // check user
        const user = await User.findOne({email})
        if(!user) {
            return res.status(404).json({
                status:false,
                message:"User does not exist"
            })
        }

        // compare password
        const isPasswordMatched = await bcrypt.compare(password , user.password)
        if(!isPasswordMatched) {
            return res.status(401).json({
                sucess:false,
                message:"Password does not match"
            })
        }

        // Generate JWT
        const payload = {
            id:user._id,
            email:user.email,
            accountType:user.accountType
        };

        const token = jwt.sign(payload , process.env.JWT_SECRET , {
            expiresIn: process.env.JWT_EXPIRES_IN,
        })

        // Hide password
        user.password = undefined;

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user,
        });
    }
    catch(err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}

exports.getProfile = async (req, res) => {

    try {

        return res.status(200).json({
            success: true,
            message: "Profile Fetched Successfully",
            user: req.user,
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });

    }

};