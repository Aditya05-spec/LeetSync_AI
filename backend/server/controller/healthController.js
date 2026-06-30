exports.healthCheck = async(req , res) => {
    try{
        return res.status(200).json({
            success: true,
            message: "LeetSync API is running successfully."
        });
    }
    catch(err) {
        console.log(err)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

