const jwt = require('jsonwebtoken')
require('dotenv').config()

exports.auth = async(req , res , next) => {
    try {
        // extract token
        const token = req.body.token || req.header("Authorization").replace("Bearer " , "")

        console.log("========== AUTH ==========");
        console.log("Authorization Header:", req.header("Authorization"));
        console.log("Extracted Token:", token);

        if(!token) {
            return res.status(401).json({
                success : false,
                message : "token missing"
            })
        }

        try{
            const decode = jwt.verify(token , process.env.JWT_SECRET)
            console.log("Decoded Token:", decode);
            req.user = decode
        }
        catch(err) {
            console.log("JWT VERIFY ERROR:");
            console.log(err);

            return res.status(401).json({
                success: false,
                message: err.message,
            });
        }
        next();
    }
    catch(err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while validating token",
        });
    }
}