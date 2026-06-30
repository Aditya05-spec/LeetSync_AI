const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    problemTitle: {
        type: String,
        required: true,
    },

    problemSlug: {
        type: String,
        required: true,
    },

    code: {
        type: String,
        required: true,
    },

    // AI Analysis
    analysis: {

        approach: {
            type: String,
            default: ""
        },

        timeComplexity: {
            type: String,
            default: ""
        },

        spaceComplexity: {
            type: String,
            default: ""
        },

        concepts: [{
            type: String
        }]

    },

    // Generated README
    readme: {
        type: String,
        default: ""
    },

    // GitHub Repository URL
    githubUrl: {
        type: String,
        default: ""
    },

    // AI Processing Status
    aiStatus: {
        type: String,
        enum: ["pending", "processing", "completed", "failed"],
        default: "pending"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Submission", submissionSchema);