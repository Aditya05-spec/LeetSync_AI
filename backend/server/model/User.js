const mongoose = require('mongoose')

const userModel = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },

    password: {
        type: String,
        required: true,
    },
    accountType: {
        type: String,
        enum: ["Student", "Admin"],
        default: "Student",
    },

    avatar: {
        type: String,
        default: "",
    },

    githubUsername: {
        type: String,
        default: "",
    },

    leetcodeUsername: {
        type: String,
        default: "",
    },
    githubRepository: {
        type: String,
        default: "",
    },

    isGithubConnected: {
        type: Boolean,
        default: false,
    }
})

module.exports = mongoose.model("User" , userModel)