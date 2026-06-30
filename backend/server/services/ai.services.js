const axios = require("axios");

exports.analyzeSubmission = async (submission) => {

    const response = await axios.post(
        "http://127.0.0.1:8000/generate",
        {
            problemTitle: submission.problemTitle,
            problemSlug: submission.problemSlug,
            language: "C++",          // Temporary
            code: submission.code
        }
    );

    return response.data;
};