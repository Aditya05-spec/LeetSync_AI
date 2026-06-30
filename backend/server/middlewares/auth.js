const jwt = require('jsonwebtoken')
require('dotenv').config()

exports.auth = async(req , res , next) => {
    try {
        // extract token
        const token = req.body.token || req.header("Authorization").replace("Bearer " , "")

        if(!token) {
            return res.status(401).json({
                success : false,
                message : "token missing"
            })
        }

        try{
            const decode = jwt.verify(token , process.env.JWT_SECRET)
            req.user = decode
        }
        catch(err) {
            return res.status(401).json({
                success: false,
                message: "Token Invalid",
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